<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">What is this all about?</h2>

        <p class="text-justify fs-5 mb-1 px-20">
              Working from home is the new normal. What was a necessity during
              the pandemic is now finding its place in the post-pandemic world.
              However, while most companies are discussing the question of how
              much time employees spend working outside the office (hybrid
              models and completely remote teams), employees start wondering
              where they could spend that time. Couldn’t office be anywhere if
              a remote home was there too?

              <br>
              <br>

              The new normal came with a huge demand for more flexibility.
              Employees are requesting to work not only from home but from
              anywhere. In our surveys and interviews, we found out that
              employees could imagine trading a certain amount of their
              variable payment for the benefit of working remotely for a
              certain amount of time per year.

              <br>
              <br>

              However, we also know that you as employers have a hard time
              conquering the compliance risks and other administrational
              efforts for this kind of employee benefit.

              <br>
              <br>

              This is why we have decided to build rhome - to help you manage
              these, and to allow your employees to rhome much more easily! We
              are currently two cofounders - Julia as the CEO and Daniel as the
              CTO. If you would like to contact us, do not hesitate to write an
              E-mail to <span class="text-primary">julia@rhome.world</span> or
              <span class="text-primary">daniel@rhome.world</span>. Looking
              forward to fruitful discussions!
        </p>

        <!--<button
          type="button"
          class="btn btn-primary er fs-6 px-8 py-4"
          data-bs-toggle="modal"
          :data-bs-target="`#${modalId}`"
        >
          {{ buttonText }}
        </button>-->
      </div>

      <!--<div class="text-center px-5">
        <img
          src="/media/illustrations/dozzy-1/10.png"
          alt=""
          class="mw-100 mh-300px"
        />
      </div>-->
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "about-us",
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("About Us", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
