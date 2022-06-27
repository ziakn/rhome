<template>
  <div class="card">
    <div class="card-body">
      <!--begin::Stepper-->
      <div id="kt_stepper_example_basic" class="stepper stepper-pills">
        <!--begin::Nav-->
        <div class="stepper-nav flex-left flex-wrap mb-10">
          <!--begin::Step 1-->
          <div
              class="stepper-item mx-2 my-4 current"
              data-kt-stepper-element="nav"
          >
            <!--begin::Line-->
            <div class="stepper-line w-40px"></div>
            <!--end::Line-->

            <!--begin::Icon-->
            <div class="stepper-icon w-40px h-40px">
              <i class="stepper-check fas fa-check"></i>
              <span class="stepper-number">1</span>
            </div>
            <!--end::Icon-->

            <!--begin::Label-->
            <div class="stepper-label">
              <h3 class="stepper-title">Account</h3>
            </div>
            <!--end::Label-->
          </div>
          <!--end::Step 1-->

          <!--begin::Step 2-->
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav">
            <!--begin::Line-->
            <div class="stepper-line w-40px"></div>
            <!--end::Line-->

            <!--begin::Icon-->
            <div class="stepper-icon w-40px h-40px">
              <i class="stepper-check fas fa-check"></i>
              <span class="stepper-number">2</span>
            </div>
            <!--begin::Icon-->

            <!--begin::Label-->
            <div class="stepper-label">
              <h3 class="stepper-title">Personal</h3>
            </div>
            <!--end::Label-->
          </div>
          <!--end::Step 2-->

          <!--begin::Step 4-->
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav">
            <!--begin::Line-->
            <div class="stepper-line w-40px"></div>
            <!--end::Line-->

            <!--begin::Icon-->
            <div class="stepper-icon w-40px h-40px">
              <i class="stepper-check fas fa-check"></i>
              <span class="stepper-number">3</span>
            </div>
            <!--begin::Icon-->

            <!--begin::Label-->
            <div class="stepper-label">
              <h3 class="stepper-title">Review</h3>
            </div>
            <!--end::Label-->

            <div class="stepper-line w-40px"></div>
          </div>
          <!--end::Step 4-->
        </div>
        <!--end::Nav-->

        <!--begin::Form-->
        <Form
            id="kt_stepper_example_basic_form"
            v-slot="{ meta }"
            :validation-schema="currentSchema"
            class="form w-lg-500px mx-auto"
        >
          <!--begin::Group-->
          <div class="mb-5">
            <!--begin::Step 1-->
            <div class="flex-column current" data-kt-stepper-element="content">
              <span
                  v-if="company"
                  class="d-inline-block position-relative mb-10"
              >
                <span class="d-inline-block mb-1 fs-2 fw-bolder">
                  {{ company }}
                </span>
                <span
                    class="d-inline-block position-absolute h-5px bottom-0 end-0 start-0 bg-primary translate rounded"
                ></span>
              </span>

              <!--begin::Input group-->
              <div class="fv-row mb-10">
                <!--begin::Label-->
                <label class="form-label">E-Mail</label>
                <!--end::Label-->

                <!--begin::Input-->
                <Field
                    class="form-control form-control-solid"
                    name="email"
                    placeholder="user@company.com"
                    required
                    type="email"
                    value=""
                />

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="email"/>
                  </div>
                </div>
                <!--end::Input-->
              </div>
              <!--end::Input group-->

              <!--begin::Input group-->
              <div class="fv-row mb-10" data-kt-password-meter="true">
                <!--begin::Label-->
                <label class="form-label">Password</label>
                <!--end::Label-->

                <!--begin::Input-->
                <Field
                    class="form-control form-control-solid"
                    name="password"
                    placeholder=""
                    required
                    type="password"
                    value=""
                    @keydown.enter="goNext"
                />

                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="password"/>
                  </div>
                </div>
                <!--end::Input-->
                <!--begin::Meter-->
                <div
                    class="d-flex align-items-center mb-3"
                    data-kt-password-meter-control="highlight"
                >
                  <div
                      class="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"
                  ></div>
                  <div
                      class="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"
                  ></div>
                  <div
                      class="flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2"
                  ></div>
                  <div
                      class="flex-grow-1 bg-secondary bg-active-success rounded h-5px"
                  ></div>
                </div>
                <!--end::Meter-->
              </div>
              <!--end::Input group-->
            </div>
            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              <div class="fv-row mb-10">
                <label class="form-label">Name</label>
                <Field
                    class="form-control form-control-solid"
                    name="name"
                    placeholder=""
                    required
                    type="text"
                    value=""
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="name"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10 form-check form-check-custom form-check-solid">
                <input
                    id="flexCheckDefault"
                    v-model="hasCompany"
                    class="form-check-input"
                    type="checkbox"
                    value=""/>
                <label class="form-check-label fs-6 " for="flexCheckDefault">
                  I have my own company.
                </label>
              </div>

              <div v-if="hasCompany" class="fv-row mb-10">
                <label class="form-label">What is your company name?</label>
                <Field
                    id="company_input"
                    :value="company"
                    class="form-control form-control-solid"
                    name="company"
                    placeholder=""
                    type="text"
                />

              </div>
              <!-- <div class="fv-row mb-10">
                <label class="form-label">Company you work for</label>
                <select
                  class="form-control form-select form-control-solid"
                  name="company"
                  data-control="select2"
                  data-placeholder="Select a company"
                  id="companyselect"
                  required
                >
                  <option></option>
                </select>
              </div> -->

              <div class="fv-row mb-10">
                <label class="form-label">Residency</label>
                <Field
                    class="form-control form-control-solid"
                    name="residency"
                    placeholder=""
                    type="text"
                    value=""
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="residency"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label"
                >Citizenship (multiple possible)</label
                >
                <!--<Field type="text" id="tagsinput" class="form-control form-control-solid" name="nationality" placeholder="" value=""/>-->
                <Field
                    id="tagsinput"
                    class="form-control form-control-solid"
                    name="nationality"
                    value=""
                />
                <!-- <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="nationality" />
                  </div>
                </div> -->
              </div>

              <!-- <div class="fv-row mb-10">
                <label class="form-label">Company Role</label>
                <Field
                  type="text"
                  class="form-control form-control-solid"
                  name="role"
                  placeholder=""
                  value=""
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="role" />
                  </div>
                </div>
              </div> -->

              <div class="fv-row mb-10">
                <label class="form-label">Company Role</label>
                <select
                    id="roleselect"
                    class="form-control form-select form-control-solid"
                    data-control="select2"
                    data-placeholder="Select role..."
                    name="role"
                >
                  <option></option>
                </select>

                <!-- <select
                    class="form-control form-select form-control-solid"
                    name="role"
                    data-control="select2"
                    data-placeholder="Select role..."
                    id="roleselect"
                >
                  <option></option>
                </select> -->
              </div>


              <div class="fv-row mb-10">
                <label class="form-label"
                >Do you have signatory rights within your company?</label
                >

                <el-select
                    v-model="selectSignatoryRights"
                    name="signatory_rights"
                    placeholder="Select..."
                >
                  <el-option label="Yes" value="yes">Yes</el-option>
                  <el-option label="No" value="no">No</el-option>
                </el-select>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label"
                >Are you in a leadership role? (e.g. Managing Director)</label
                >

                <el-select
                    v-model="selectLeadershipRole"
                    name="leadership_role"
                    placeholder="Select..."
                >
                  <el-option label="Yes" value="yes">Yes</el-option>
                  <el-option label="No" value="no">No</el-option>
                </el-select>
              </div>
              <!--
                           <div class="fv-row mb-10">
                             <label class="form-label">Are you in a sales role?</label><br/>

                             <el-select
                                 v-model="selectSalesRole"
                                 name="sales_role"
                                 placeholder="Select..."
                             >
                               <el-option label="Yes" value="yes">Yes</el-option>
                               <el-option label="No" value="no">No</el-option>
                             </el-select>
                           </div>

                                         <div class="fv-row mb-10">
                                           <label class="form-label"
                                           >Countries where you own property</label
                                           >
                                           <input
                                               id="tagsinput2"
                                               class="form-control form-control-solid"
                                               name="countries_home_owner"
                                               placeholder=""
                                               type="text"
                                               value=""
                                           />
                                            <div class="fv-plugins-message-container">
                                             <div class="fv-help-block">
                                               <ErrorMessage name="countries_home_owner" />
                                             </div>
                                           </div>
                           </div> -->
              <!--
                            <div class="fv-row mb-10">
                              <label class="form-label"
                              >Countries you have close bonds with (e.g. family, estate,
                                ...)</label
                              >
                              <Field
                                  id="tagsinput3"
                                  class="form-control form-control-solid"
                                  name="countries_close_bonds"
                                  placeholder=""
                                  type="text"
                                  value=""
                              />
                               <div class="fv-plugins-message-container">
                                <div class="fv-help-block">
                                  <ErrorMessage name="countries_close_bonds" />
                                </div>
                              </div>
            </div>
            -->
            </div>
            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              Thank you - this is all we need for now. Please review your input,
              and click submit to finish creating your account.
              <Datatable
                  :enable-items-per-page-dropdown="false"
                  :rows-per-page="50"
                  :table-data="tableData1"
                  :table-header="tableHeader"
              >
                <template v-slot:cell-key="{ row: kpi }">
                  {{ kpi.key }}
                </template>
                <template v-slot:cell-value="{ row: kpi }">
                  <div
                      v-if="
                      kpi.key == 'Nationality' ||
                      kpi.key == 'Countries Home Owner' ||
                      kpi.key == 'Countries Close Bonds'
                    "
                  >
                    <span
                        v-for="tag in kpi.value"
                        :key="tag"
                        class="badge badge-primary badge-lg mx-1 my-1"
                    >{{ tag }}</span
                    >
                  </div>
                  <div v-else>
                    {{ kpi.value }}
                  </div>
                </template>
              </Datatable>

              <!--begin::Input group-->
              <div class="d-flex flex-column mb-8 mt-5">
                <label class="fs-6 fw-bold mb-2"
                >Anything else we should know?</label
                >
                <el-input
                    v-model="comment"
                    name="comment"
                    placeholder="Write your text here..."
                    rows="5"
                    type="textarea"
                />
              </div>
              <!--end::Input group-->
            </div>
            <!--begin::Step 1-->
          </div>
          <!--end::Group-->

          <!--begin::Actions-->
          <div class="d-flex flex-stack">
            <!--begin::Wrapper-->
            <div class="me-2">
              <button
                  class="btn btn-light btn-active-light-primary"
                  data-kt-stepper-action="previous"
                  type="button"
                  @click="prev_step"
              >
                Back
              </button>
            </div>
            <!--end::Wrapper-->

            <!--begin::Wrapper-->
            <div>
              <button
                  class="btn btn-primary"
                  data-kt-stepper-action="submit"
                  type="button"
                  @click="submit"
              >
                <span class="indicator-label"> Submit </span>
                <span class="indicator-progress">
                  Please wait...
                  <span
                      class="spinner-border spinner-border-sm align-middle ms-2"
                  ></span>
                </span>
              </button>

              <button
                  :disabled="!(meta.valid && meta.touched)"
                  class="btn btn-primary"
                  data-kt-stepper-action="next"
                  type="button"
                  @click="next_step"
              >
                Continue
              </button>
            </div>
            <!--end::Wrapper-->
          </div>
          <!--end::Actions-->
        </Form>
        <!--end::Form-->
      </div>
      <!--end::Stepper-->
    </div>
  </div>
</template>

<script lang="js">
import {defaultStepperOptions, StepperComponent} from "@/assets/ts/components/_StepperComponent";
import {computed, defineComponent, onMounted, ref} from "vue";
// import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import {getIllustrationsPath} from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
import Datatable from "@/components/kt-datatable/KTDatatable.vue";
import {useRouter} from "vue-router";
import Tagify from '@yaireo/tagify';
import $ from 'jquery';
// import roleselect from "roleselect"
import {ErrorMessage, Field, Form} from "vee-validate";
import * as yup from 'yup';
import {select2} from "select2";
import {PasswordMeterComponent} from "@/assets/ts/components";
import Swal from "sweetalert2";

export default defineComponent({
  name: "onboarding_self_employed",
  components: {
    Datatable,
    ErrorMessage,
    Field,
    Form,
  },
  props: ['company'],
  data() {
    const step = ref(0);
    const schemas = [yup.object({
      email: yup.string().required().email().label("Email"),
      password: yup.string().required().min(8).label("Password"),
    }),
      yup.object({
        name: yup.string().required().label("Name"),
        residency: yup.string().required().label("Country of residency"),
        // company: yup.string().required().label("Company"),
        // nationality:yup.string().required().label("Nationality"),
        // role: yup.string().required().label("Role in the company"),
        // role1: yup.string().required().label("Role in the company")

      })]
    const currentSchema = computed(() => {
      return schemas[step.value];
    });

    function next_step() {
      step.value++;
      console.log(schemas[step.value]);
      this.stepper.goNext();
      console.log(step.value);
    }

    function prev_step() {
      if (!(step.value <= 0)) {
        step.value--
      }
    }

    return {
      schemas,
      step,
      currentSchema,
      prev_step,
      next_step,
      // disabled_input:false,
      // roles: [],
      comment: "",
      userService: null,
      selectSignatoryRights: null,
      selectLeadershipRole: null,
      selectSalesRole: null,
      stepper: null,
      router: null,
      tableHeader: [
        {
          name: "",
          key: "key",
          sortable: false,
        },
        {
          name: "",
          key: "value",
          sortable: false,
        },
      ],
      tableData1: [
        {"key": "-", "value": "-"}
      ],
      data: {}
    }
  },
  created() {
    this.userService = useUserService;
    this.router = useRouter();
  },
  mounted() {
    //get list of roles from flask
    console.log("role select")
    // if(this.company){
    //   document.getElementById("company_input").readOnly = true;
    // }

    // this.userService.getRoles().then((data) => {
    //   var el = document.querySelector("#roleselect");

    //   for (var i in data) {
    //     var option = document.createElement("option");
    //     option.text = data[i];
    //     el.add(option);

    //   }
    // });

    const userService = this.userService

    $('#roleselect').select2({
      ajax: {
        delay: 250,
        transport: function (params, success, failure) {
          // this.userService.getRoles().then(data)
          console.log(params.data.term)
          userService.getRoles(params.data.term)
              // .then(result => result.toString())
              .then(result => result.map(item => ({id: item, text: item})))
              .then(data => ({results: data}))
              .then(result => {
                console.log(result)
                success(result)
              })
              .catch(failure)
        },
      },
      minimumInputLength: 1,
      tags: true,

    });

//       // Query parameters will be ?search=[term]&type=public
//       return query;
//     }
//   }
// });


    PasswordMeterComponent.bootstrap();
    // this.userService.getCompanies().then((data) => {
    //   console.log(data);
    //   var el = document.querySelector("#companyselect");
    //   for (var i in data) {
    //     var option = document.createElement("option");
    //     option.text = data[i];
    //     el.add(option);
    //   }
    // });
    // $('#companyselect').select2();

    var inputElm = document.querySelector("#tagsinput");
    var tagify = new Tagify(inputElm);

    var inputElm2 = document.querySelector("#tagsinput2");
    var tagify2 = new Tagify(inputElm2);

    var inputElm3 = document.querySelector("#tagsinput3");
    var tagify3 = new Tagify(inputElm3);

    var element = document.querySelector("#kt_stepper_example_basic");
    // var stepper = new StepperComponent(element as HTMLElement, defaultStepperOptions);
    this.stepper = new StepperComponent(element, defaultStepperOptions);
    var that = this;
    this.stepper.on("kt.stepper.next", function (stepper_) {
      // that.stepper.goNext();
      if (that.stepper.currentStepIndex == 3) {
        // Save on remote
        // var el = document.querySelector("#kt_stepper_example_basic_form");
        console.log(document.forms[0]);
        const formData = new FormData(document.forms[0]);//getElementById('kt_stepper_example_basic_form'))
        // that.tableData1 = [];
        that.tableData1.length = 0;
        that.data.length = 0;
        for (var pair of formData.entries()) {
          console.log(pair[0] + ': ' + pair[1]);

          if (pair[0] == "nationality") {
            that.data[pair[0]] = tagify.value.map((tag) => tag["value"]);
          } else if (pair[0] == "countries_home_owner") {
            that.data[pair[0]] = tagify2.value.map((tag) => tag["value"]);
          } else if (pair[0] == "countries_close_bonds") {
            that.data[pair[0]] = tagify3.value.map((tag) => tag["value"]);
          } else if (pair[0] == "comment") {
            that.data[pair[0]] = that.comment;
          } else {
            that.data[pair[0]] = pair[1];
          }

          console.log(that.data[pair[0]]);
          if (pair[0] != "password" && pair[0] != "comment") {
            that.tableData1.push({"key": that.capitalize(pair[0].replaceAll("_", " ")), "value": that.data[pair[0]]});
          }
        }
        // that.data["company"] = that.company;
        // that.tableData1.push({"key": "Company", "value": that.company});
        console.log('form ko data', that.data);
        console.log('table ko data', that.tableData1);
      }
    });
    this.stepper.on("kt.stepper.previous", function (stepper_) {
      that.stepper.goPrev();
    });
  },
  methods: {
    // search(input) {
    //   if (input.length < 1) { return [] }
    //   return countries.filter(country => {
    //     return country.toLowerCase()
    //       .startsWith(input.toLowerCase())
    //   })
    // },
    submit() {
      var that = this;
      this.userService.createSelfEmployed(this.data).then((resp) => {
        console.log(resp);
        if ("error" in resp) {
          Swal.fire({
            text: "Could not sign up: " + resp["error"],
            icon: "error",
            buttonsStyling: false,
            confirmButtonText: "Ok.",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          });
        } else {
          Swal.fire({
            text: "You have successfully signed up!",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({name: "dashboard"});
          });
        }
      });
    },
    goNext() {
      this.stepper.goNext();
    },
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase()
      });
    }
  },
  setup() {
    const hasCompany = ref(false);
    onMounted(() => {
      // setCurrentPageBreadcrumbs("Getting Started", []);
    });

    return {
      hasCompany,
      getIllustrationsPath,
    };
  },
});
</script>
