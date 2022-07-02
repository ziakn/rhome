<template>

  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">
          {{$t("txt73")}}
        </h2>
        <ul class="nav nav-tabs nav-line-tabs nav-line-tabs-2x mb-5 fs-6">
            <li class="nav-item">
                <a class="nav-link active" data-bs-toggle="tab" href="#general">    <h3 class="card-title">{{$t("General")}}</h3></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" data-bs-toggle="tab" href="#employer">    <h3 class="card-title">{{$t("Employer")}}</h3></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" data-bs-toggle="tab" href="#employee">    <h3 class="card-title">{{$t("Employee")}}</h3></a>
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
                           {{$t(item.question) }}
                        </button>
                      </h2>
                      <div
                        :id="'body_' + index"
                        class="accordion-collapse collapse"
                        :aria-labelledby="'header_' + index"
                        data-bs-parent="#kt_accordion"
                      >
                        <div class="accordion-body">
                          {{$t(item.answer) }}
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
                          {{$t(item.question) }}
                        </button>
                      </h2>
                      <div
                        :id="'body_' + index"
                        class="accordion-collapse collapse"
                        :aria-labelledby="'header_' + index"
                        data-bs-parent="#kt_accordion"
                      >
                        <div class="accordion-body">
                           {{$t(item.answer) }}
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
                          {{$t(item.question) }}
                        </button>
                      </h2>
                      <div
                        :id="'body_' + index"
                        class="accordion-collapse collapse"
                        :aria-labelledby="'header_' + index"
                        data-bs-parent="#kt_accordion"
                      >
                        <div class="accordion-body">
                          {{$t(item.answer)}}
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
          question: "q1",
          answer: "a1"
        },
        {
          question: "q2",
          answer: "a2"
        },
        {
          question: "q3",
          answer: "a3"
        },
        {
          question: "q4",
          answer: "a4"
        },
        {
          question: "q5",
          answer: "a5"
        },
        {
          question: "q6",
          answer: "a6"
        },
      ],
        employer_faq_data:[
        {
          question: "q7",
          answer: "a7"
        },
        {
          question: "q8",
          answer: "a8"
        },
        {
          question: "q9",
          answer: "a9"
        },
        // {
        //   question: "What type of workforce solutions do you offer for large-scale staffing needs?",
        //   answer: "Answer!"
        // },
        {
          question: "q10",
          answer: "a10"
        },
        {
          question: "q11",
          answer: "a11"
        },
      ],
       employee_faq_data:[
        {
          question: "q12",
          answer: "a12"
        },
        // {
        //   question: "Where can I find user guides for HR?",
        //   answer: "Answer!"
        // },
        {
          question: "q13",
          answer: "a13"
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
