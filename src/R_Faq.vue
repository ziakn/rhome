<template>

  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">
          Frequently Asked Questions
        </h2>
        <ul class="nav nav-tabs nav-line-tabs nav-line-tabs-2x mb-5 fs-6">
            <li class="nav-item">
                <a class="nav-link active" data-bs-toggle="tab" href="#general">    <h3 class="card-title">General</h3></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" data-bs-toggle="tab" href="#employer">    <h3 class="card-title">Employer</h3></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" data-bs-toggle="tab" href="#employee">    <h3 class="card-title">Employee</h3></a>
            </li>
        </ul>

        <div class="tab-content" id="myTabContent">
            <div class="tab-pane fade show active" id="general" role="tabpanel">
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
            <div class="tab-pane fade" id="employer" role="tabpanel">
               <!--begin::Accordion-->
                <div class="mx-12">
                  <div class="accordion accordion-icon-toggle" id="kt_accordion">
                    <div
                      class="accordion-item"
                      v-for="(item, index) in employer_faq_data"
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
            <div class="tab-pane fade" id="employee" role="tabpanel">
                      <!--begin::Accordion-->
                <div class="mx-12">
                  <div class="accordion accordion-icon-toggle" id="kt_accordion">
                    <div
                      class="accordion-item"
                      v-for="(item, index) in employee_faq_data"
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
          question: "What is rhome?",
          answer: "Rhome is a platform for the easy mangement of employees that are working remotely for the company and the associated risks in term of social security, corporate tax, and permanent establishment. "
        },
        {
          question: "What are the types of accounts that can be created?",
          answer: "There are three types of accounts: one for companies, one for its employees, and one for self-employeed persons."
        },
        {
          question: "Can a company invite its employees to join rhome?",
          answer: "Yes, for example the HR manager of the company can invite its employees to join rhome after creating the company account. An email will be sent to the employees with a link to sign up on rhome. Naturally, they can also manually sign up on the website as well."
        },
        {
          question: "What kind of risk profile is the rhome engine based on?",
          answer: "Currently, the risk a company is exposed to when following the advice of the rhome platform is minimal. However, in the future, the platform will support operating under multiple levels of risk that are individually adjustable for each company."
        },
        {
          question: "What is the checklist for when I create a trip?",
          answer: "You may use this checklist to prepare for your remote work trip! There are lots of things that you can forget or that are just plain annoying to deal with like getting a nicely priced flight or booking a coworking space. We also help with legal things such as VISA or A1 certificates and propose concrete steps to get those easily."
        },
        {
          question: "How quickly will you get back to us when we request assistance with a case?",
          answer: "One business day!"
        },
      ],
        employer_faq_data:[
        {
          question: "How much do you charge for your services?",
          answer: "Answer!"
        },
        {
          question: "What is the benefit of working with Rhome?",
          answer: "Answer!"
        },
        {
          question: "What industries do you specialize in?",
          answer: "Answer!"
        },
        {
          question: "What type of workforce solutions do you offer for large-scale staffing needs?",
          answer: "Answer!"
        },
        {
          question: "Is my employer required to supply office equipment?",
          answer: "Answer!"
        },
        {
          question: "Do you take care of payroll and taxes for flexible employees?",
          answer: "Answer!"
        },
        {
          question: "Are candidates offered benefits with their employment?",
          answer: "Answer!"
        },
        {
          question: "Can I change my work schedule?",
          answer: "Answer!"
        },
        {
          question: "If I am unsatisfied with a candidate’s performance, what will you do?",
          answer: "Answer!"
        },
      ],
       employee_faq_data:[
        {
          question: "Where can I find guidance on contracts of employment?",
          answer: "Answer!"
        },
        {
          question: "Where can I find user guides for HR?",
          answer: "Answer!"
        },
        {
          question: "Where can I find Information and guidance on right to work requirements, immigration, certificates of sponsorship and student workers?",
          answer: "Answer!"
        },
        {
          question: "How will I report exception time (vacation, sick, and personal time)?.",
          answer: "Answer!"
        },
        {
          question: "How will I report overtime?",
          answer: "Answer!"
        },
       
      ],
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
