<script setup>
import VueMultiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.css";

const confirm = ref(null);
const handleShowModal = (addressId) => {
  confirm.value.id = addressId;
  confirm.value.modal.showModal();
};

const {
  address,
  getDistrictList,
  getAreaList,
  getSavedAddressList,
  handleUpdateAddress,
  handleDeleteAddress,
} = useAddress();

await getSavedAddressList();
await getDistrictList();

const addAddressPopup = ref(null);

const updateAddressForm = ref(null);
const selectedAddressId = ref(null);

const selectedAddressType = ref("");
const selectedStreet = ref("");
const selectedContactPersonName = ref("");
const selectedContactPersonNumber = ref("");
const selectedContactPersonZipCode = ref("");

const selectedDistrict = ref(null);
const selectedArea = ref(null);

const updateAreaList = async (district) => {
  selectedDistrict.value = district;
  await getAreaList(district.id);
  selectedArea.value = { id: null, name: "" };
};

const handleOpenUpdateAddressForm = async (selectedAddress) => {
  updateAddressForm.value.showModal();
  selectedAddressId.value = selectedAddress;
  selectedAddressType.value =
    selectedAddress.address_type === "Home"
      ? 1
      : selectedAddress.address_type === "Office"
        ? 2
        : "";

  selectedDistrict.value = address.value.districtList.find(
    (district) => district.id === selectedAddress.district.id,
  );

  await getAreaList(selectedAddress.district.id);
  selectedArea.value = address.value.areaList.find(
    (area) => area.id === selectedAddress.area.id,
  );
  selectedStreet.value = selectedAddress.address;
  selectedContactPersonName.value = selectedAddress.contact_person_name;
  selectedContactPersonNumber.value = selectedAddress.contact_person_number;
  selectedContactPersonZipCode.value = selectedAddress.zip_code;
};

const handleUpdateAddressSubmit = async (values, { resetForm }) => {
  await handleUpdateAddress(
    {
      address_type: values.addressType === "" ? null : values.addressType,
      district_id:
        values.addressDistrict === "" ? null : values.addressDistrict.id,
      area_id: values.addressArea === "" ? null : values.addressArea.id,
      address: values.addressStreet === "" ? null : values.addressStreet,
      contact_person_name:
        values.contactPersonName === "" ? null : values.contactPersonName,
      contact_person_number:
        values.contactPersonNumber === "" ? null : values.contactPersonNumber,
      zip_code: values.zipCode === "" ? null : values.zipCode,
    },
    selectedAddressId.value.id,
  );
  await getSavedAddressList();
  resetForm();
  updateAddressForm.value.close();
};

const handleDelete = async () => {
  await handleDeleteAddress(confirm.value.id);
  await getSavedAddressList();
};

const translate = useTranslateField();

useSeoMeta({
  title: "Address",
});

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});
</script>
<template>
  <div>
    <div class="mb-5 flex items-center justify-between">
      <h1 class="text-xl font-black text-primary">{{ $t("Address") }}</h1>
      <button
        class="flex items-center rounded-md bg-secondary px-2 py-1 text-white"
        aria-label="Add New Address"
        @click="addAddressPopup.open()"
      >
        <NuxtIcon name="add" class="me-2 text-24" />
        <span>{{ $t("Add Address") }}</span>
      </button>
    </div>
    <div class="mb-20 overflow-x-auto">
      <table
        v-if="address?.savedAddressList?.length"
        class="table bg-white text-center"
      >
        <thead class="bg-primary text-base font-medium text-white">
          <tr>
            <td class="rounded-tl-md">{{ $t("No") }}.</td>
            <td>{{ $t("Type") }}</td>
            <td>{{ $t("Name") }}</td>
            <td>{{ $t("Number") }}</td>
            <td>{{ $t("Zip Code") }}</td>
            <td>{{ $t("Address") }}</td>
            <td>{{ $t("City/District") }}</td>
            <td>{{ $t("Area") }}</td>
            <!-- <td>Post Code</td> -->
            <td class="rounded-tr-md">{{ $t("Actions") }}</td>
          </tr>
        </thead>
        <tbody class="text-[0.875rem] font-normal">
          <tr
            v-for="(savedAddress, index) in address.savedAddressList"
            :key="`${savedAddress}`"
          >
            <td :class="{ 'rounded-bl-md': index === 10 }">#{{ index + 1 }}</td>
            <td>{{ savedAddress.address_type }}</td>
            <td>{{ savedAddress.contact_person_name }}</td>
            <td>{{ savedAddress.contact_person_number }}</td>
            <td>{{ savedAddress.zip_code }}</td>
            <td>{{ savedAddress.address }}</td>

            <td>{{ savedAddress?.district?.district_name }}</td>
            <td>{{ savedAddress?.area?.name }}</td>
            <td
              :class="{
                'rounded-br-md':
                  index === savedAddress?.savedAddressList?.length - 1,
              }"
            >
              <div class="flex items-center gap-2">
                <NuxtIcon
                  name="edit_square"
                  class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
                  @click="() => handleOpenUpdateAddressForm(savedAddress)"
                />
                <NuxtIcon
                  name="delete"
                  class="cursor-pointer text-24 transition ease-in-out hover:text-primary"
                  role="button"
                  @click="() => handleShowModal(savedAddress.id)"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-else class="rounded-md bg-white p-4 shadow">
        {{ $t(`You haven't added any address yet.`) }}
      </div>
    </div>
    <AddAddressPopup ref="addAddressPopup" />

    <Teleport to="body">
      <dialog id="return-order" ref="updateAddressForm" class="modal">
        <div class="modal-box max-w-[35rem] bg-white p-6">
          <button
            class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 outline-none"
            aria-label="close-popup"
            @click="updateAddressForm.close()"
          >
            ✕
          </button>
          <h5 class="mb-4 font-semibold text-primary">
            {{ $t("Update Address") }}
          </h5>
          <VeeForm @submit="handleUpdateAddressSubmit" v-slot="{ values }">
            <VeeField
              v-model="selectedAddressType"
              name="addressType"
              as="select"
              class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
            >
              <option value="" disabled selected>
                {{ $t("Select Address Type") }}
              </option>
              <option :value="1">{{ $t("Home") }}</option>
              <option :value="2">{{ $t("Office") }}</option>
            </VeeField>
            <VeeErrorMessage
              name="addressType"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <VeeField
              v-model="selectedContactPersonName"
              name="contactPersonName"
              type="text"
              :placeholder="$t('Enter Customer Name')"
              class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
            />
            <VeeErrorMessage
              name="contactPersonName"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <VeeField
              v-model="selectedContactPersonNumber"
              name="contactPersonNumber"
              type="text"
              :placeholder="$t('Enter Customer Phone Number')"
              class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.phoneRule"
            />
            <VeeErrorMessage
              name="contactPersonNumber"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <VeeField
              v-model="selectedContactPersonZipCode"
              name="zipCode"
              type="text"
              :placeholder="$t('Zip Code')"
              class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.onlyNumbers"
            />
            <VeeErrorMessage
              name="contactPersonZipCode"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <VeeField
              v-model="selectedStreet"
              name="addressStreet"
              type="text"
              :placeholder="$t('Enter House No., Road, Area, Landmark')"
              class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
              :rules="formRules.required"
            />
            <VeeErrorMessage
              name="addressStreet"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <VeeField
              type="select"
              name="addressDistrict"
              v-slot="{ value, setValue }"
              :rules="formRules.idRule"
              v-model="selectedDistrict"
            >
              <VueMultiselect
                id="addressDistrict"
                :model-value="value"
                @update:modelValue="(selectedValue) => setValue(selectedValue)"
                :options="address?.districtList ?? []"
                :placeholder="$t('Select City/District')"
                class="mb-4"
                :customLabel="
                  ({ district_name, district_name_bn }) =>
                    translate(district_name, district_name_bn)
                "
                @select="(value) => updateAreaList(value)"
              >
              </VueMultiselect>
            </VeeField>
            <VeeErrorMessage
              name="addressDistrict"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <VeeField
              type="select"
              name="addressArea"
              v-slot="{ value, setValue }"
              :rules="formRules.idRule"
              v-model="selectedArea"
            >
              <VueMultiselect
                id="addressArea"
                :model-value="value"
                @update:modelValue="(selectedValue) => setValue(selectedValue)"
                :options="address?.areaList ?? []"
                :placeholder="$t('Select Area')"
                :customLabel="({ name, name_bn }) => translate(name, name_bn)"
                class="mb-4"
              >
              </VueMultiselect>
            </VeeField>
            <VeeErrorMessage
              name="addressArea"
              class="mb-4 ms-2 inline-block text-sm text-red-500"
            />
            <button
              type="submit"
              class="w-full rounded-md bg-secondary p-3 text-white"
              aria-label="Submit Return Request"
            >
              {{ $t("Update Address") }}
            </button>
          </VeeForm>
        </div>
      </dialog>
    </Teleport>

    <ConfirmModal ref="confirm" @yes="handleDelete" />
  </div>
</template>
