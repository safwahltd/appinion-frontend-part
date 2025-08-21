<script setup>
import VueMultiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.css";

const translate = useTranslateField();
const addNewAddressForm = ref(null);
const selectedDistrictId = ref("");
const selectedAreaId = ref("");

const { address, getAreaList, handleSaveAddress, getSavedAddressList } =
  useAddress();

const loadingAreaList = ref(false);
const updateAreaList = async (districtId) => {
  selectedDistrictId.value = districtId;
  try {
    loadingAreaList.value = true;
    await getAreaList(districtId);
  } catch (error) {
    console.error(error);
  } finally {
    loadingAreaList.value = false;
  }
  selectedAreaId.value = "";
};

const handleSubmit = async (values, { resetForm }) => {
  await handleSaveAddress({
    address_type: values.addressType === "" ? null : values.addressType,
    district_id:
      values.addressDistrict === "" ? null : values.addressDistrict?.id,
    area_id: values.addressArea === "" ? null : values.addressArea?.id,
    address: values.addressStreet === "" ? null : values.addressStreet,
    contact_person_name:
      values.contactPersonName === "" ? null : values.contactPersonName,
    contact_person_number:
      values.contactPersonNumber === "" ? null : values.contactPersonNumber,
    zip_code: values.zipCode === "" ? null : values.zipCode,
  });
  addNewAddressForm.value.close();
  await getSavedAddressList();
  resetForm();
};

defineExpose({
  open() {
    addNewAddressForm.value.showModal();
  },
});

const defineEmits = defineEmits(["refreshData"]);

const { locale } = useI18n();
let formRules = null;
watchEffect(() => {
  formRules = createFormRules(locale.value);
});
</script>
<template>
  <Teleport to="body">
    <dialog id="add-new-address" ref="addNewAddressForm" class="modal">
      <div class="modal-box max-w-[35rem] bg-white p-6">
        <button
          class="btn btn-circle btn-ghost btn-sm absolute right-2 top-2 outline-none"
          aria-label="close-popup"
          @click="addNewAddressForm.close()"
        >
          ✕
        </button>
        <h5 class="mb-4 font-semibold text-primary">
          {{ $t("Add Address") }}
        </h5>
        <VeeForm @submit="handleSubmit">
          <VeeField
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
            name="zipCode"
            type="text"
            :placeholder="$t('Zip Code')"
            class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
            :rules="formRules.onlyNumbers"
          />
          <VeeErrorMessage
            name="zipCode"
            class="mb-4 ms-2 inline-block text-sm text-red-500"
          />
          <VeeField
            type="select"
            name="addressDistrict"
            v-slot="{ value, setValue }"
            :rules="formRules.idRule"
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
              @select="(value) => updateAreaList(value.id)"
            >
            </VueMultiselect>
          </VeeField>
          <VeeErrorMessage
            name="addressDistrict"
            class="mb-4 ms-2 inline-block text-sm text-red-500"
          />
          <div
            v-if="loadingAreaList"
            class="mb-4 w-full rounded-md border border-stroke px-4 py-2"
          >
            Loading...
          </div>
          <VeeField
            v-else
            type="select"
            name="addressArea"
            v-slot="{ value, setValue }"
            :rules="formRules.idRule"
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
            class="w-full rounded-md bg-primary p-3 text-white"
            aria-label="Submit Return Request"
          >
            {{ $t("Save Address") }}
          </button>
        </VeeForm>
      </div>
    </dialog>
  </Teleport>
</template>
