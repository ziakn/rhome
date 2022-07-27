<template>
  <div
      :class="'form-check form-check-custom form-check-solid form-check-success ' + color"
      style="display: inline-flex"
  >
    <input
        class="form-check-input"
        type="radio"
        value=""
        id="flexRadioChecked"
        checked="checked"
        :data-bs-toggle = "data_bs_toggle??''"
        :data-bs-target = "data_bs_target??''"
        readonly
    />
  </div>
</template>
<script lang="ts">
import {defineComponent} from "vue";
export default defineComponent({
  name: "RadioButton",
  props: [
      "item",
      "color",
      "data_bs_toggle",
      "data_bs_target"
  ]
})
</script>
