<script setup>
const { item } = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const handleClick = (e) => {
  const currentLi = e.currentTarget;
  const siblingLis = currentLi.parentElement.querySelectorAll("li");

  siblingLis.forEach((li) => {
    const childUl = li.querySelector("ul");
    const name = li.querySelector(".name");
    if (childUl) {
      if (li === currentLi) {
        childUl.classList.toggle("show");
        name.classList.toggle("text-primary");
        name.classList.toggle("font-medium");
      } else {
        childUl.classList.remove("show");
        name.classList.remove("text-primary");
        name.classList.remove("font-medium");
      }
    }
  });
};

const translate = useTranslateField();
</script>

<template>
  <li class="w-[324px] p-2" @click.stop="handleClick">
    <div class="flex items-center gap-4 rounded-lg p-1 hover:bg-[#f4f4f4]">
      <ImageComponent
        :src="item?.img_url ?? null"
        :alt="item?.name ?? null"
        class-name="w-10 h-10 rounded-full"
      />
      <NuxtLink
        :to="{ path: '/products', query: { category: item.slug } }"
        class="name"
        :aria-label="`See products from ${item.name} category`"
      >
        {{ translate(item.name, item.name_bn) }}
        <span class="sr-only">
          {{ `See products from ${item.name} category` }}
        </span>
      </NuxtLink>
      <NuxtIcon
        v-if="item?.child_category?.length"
        name="chevron_right"
        class="ms-auto text-24"
      />
    </div>
    <ul v-if="item?.child_category" class="rounded-md bg-[#f9f9f9] shadow-xl">
      <DropdownItem
        v-for="child in item.child_category"
        :key="child.id"
        :item="child"
      />
    </ul>
  </li>
</template>

<style scoped>
li {
  list-style: none;
  cursor: pointer;
  position: relative;
}

li > ul {
  position: absolute;
  top: 0;
  right: 0;
  left: 100%;
  bottom: 0;
  opacity: 0;
  visibility: hidden;
  transform: translateX(-100%);
  transition: all 0.3s ease-in-out;
  z-index: -2;
  width: 100%;
  height: fit-content;
}

li > ul.show {
  opacity: 1;
  visibility: visible;
  transform: translateX(0%);
}

/* li:hover > ul {
  display: block;
} */
</style>
