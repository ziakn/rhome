<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">
          Frequently Asked Questions
        </h2>
        <!--begin::Accordion-->
        <div class="mx-12">
          <div class="accordion accordion-icon-toggle" id="kt_accordion">
            <div
              class="accordion-item"
              v-for="(item, index) in this.faq_data"
              :key="index"
            >
              <h2 class="accordion-header" :id="'header_' + index">
                <button
                  class="accordion-button fs-4 fw-bold collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  :data-bs-target="'#body_' + index"
                  aria-expanded="false"
                  :aria-controls="'body_' + index"
                >
                  {{ item.question }}
                </button>
              </h2>
              <div
                :id="'body_' + index"
                class="accordion-collapse collapse"
                :aria-labelledby="'header_' + index"
                data-bs-parent="#kt_accordion"
              >
                <div class="accordion-body">
                  {{ item.answer }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <!--end::Accordion-->
      </div>
    </div>
  </div>
</template>

<script lang="js">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "faq",
  data() {
    return {
      faq_data:[
        { 
          question:"What is rhome?",
          answer:"Rhome is a platform for the easy mangement of employees that are working remotely for the company and the associated risks in term of social security, corporate tax, and permanent establishment. "
        },
        { 
          question:"What are the types of accounts that can be created?",
          answer: "There are three types of accounts: one for companies, one for its employees, and one for self-employeed persons."
        },
        { 
          question:"Can a company invite its employees to join rhome?",
          answer:"Yes, for example the HR manager of the company can invite its employees to join rhome after creating the company account. An email will be sent to the employees with a link to sign up on rhome. Naturally, they can also manually sign up on the website as well."
        },
        { 
          question:"What kind of risk profile is the rhome engine based on?",
          answer:"Currently, the risk a company is exposed to when following the advice of the rhome platform is minimal. However, in the future, the platform will support operating under multiple levels of risk that are individually adjustable for each company."
        },
      ]
    }
  },
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("FAQs", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
