<template>
  <div class="col-xl-4">
    <router-link
        :to="toRoute"
        class="card hoverable"
        :class="bgColor"
    >
      <div class="card-body">
          <span
              :class="`svg-icon-white`"
              class="svg-icon svg-icon-3x mx-n1"
          >
            <inline-svg :src="svgPath"/>
          </span>
        <div
            ref="counter"
            :class="`text-inverse-primary`"
            class="fw-bolder fs-2 mb-2 mt-5"
        >
          0
        </div>
        <div
            :class="`text-inverse-primary`"
            class="fw-bold fs-7"
        >
          {{ $t(titlei18n) }}
        </div>
      </div>
    </router-link>
  </div>
</template>
<script lang="ts">
import {defineComponent} from "vue";
import {CountUp} from "@/assets/countUp";

export default defineComponent({
  name: "DashboardCount",
  props: ["bgColor", "count", "titlei18n", "toRoute", "svgPath"],
  data() {
    return {};
  },
  methods: {},
  mounted() {
    setTimeout(() => {
      const newValue = this.$refs.counter;
      let countup1 = new CountUp(newValue, this.count);
      if (!countup1.error) {
        countup1.start();
      }
    }, 1000)
  }
});
</script>
