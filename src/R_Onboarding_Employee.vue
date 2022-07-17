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
              <h3 class="stepper-title">{{ $t("Account") }}</h3>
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
              <h3 class="stepper-title">{{ $t("Persona") }}</h3>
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
              <h3 class="stepper-title">{{ $t("Review") }}</h3>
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
                <label class="form-label">{{ $t("EMail") }}</label>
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
                <label class="form-label">{{ $t("Password") }}</label>
                <!--end::Label-->

                <!--begin::Input-->
                <Field
                    class="form-control form-control-solid"
                    name="password"
                    placeholder=""
                    required
                    type="password"
                    value=""
                    @keydown.enter="goNext(meta)"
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
                <label class="form-label">{{ $t("Name") }}</label>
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

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt78") }}</label>
                <Field
                    id="company_input"
                    :value="company"
                    class="form-control form-control-solid"
                    name="company"
                    placeholder=""
                    type="text"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="company"/>
                  </div>
                </div>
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
                <label class="form-label">{{ $t("Residency") }}</label>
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

              <!-- TEST I18N -->
              <!-- <div class="fv-row mb-10">
                <label class="form-label">{{$t('about')}}</label>
                <Field
                  type="text"
                  class="form-control form-control-solid"
                  name="residency"
                  placeholder=""
                  value=""
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="residency" />
                  </div>
                </div>
               </div>  -->

              <div class="fv-row mb-10">
                <label class="form-label"
                >{{ $t("txt79") }}</label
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
                <label class="form-label">{{ $t("CompanyRole") }}</label>
                <select
                    id="roleselect"
                    :data-placeholder="$t('CompanyRole1')"
                    class="form-control form-select form-control-solid"
                    data-control="select2"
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

              <div id="app">
                <autocomplete
                    :search="search"
                    aria-label="Search for a country"
                    placeholder="Search for a country"
                ></autocomplete>
              </div>


              <div class="fv-row mb-10">
                <label class="form-label"
                >{{ $t("txt80") }}</label
                >

                <el-select
                    v-model="selectSignatoryRights"
                    :placeholder="$t('Select1')"
                    name="signatory_rights"
                >
                  <el-option label="Yes" value="yes">{{ $t("Yes") }}</el-option>
                  <el-option label="No" value="no">{{ $t("No") }}</el-option>
                </el-select>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label"
                >{{ $t("txt81") }}</label
                >

                <el-select
                    v-model="selectLeadershipRole"
                    :placeholder="$t('Select1')"
                    name="leadership_role"
                >
                  <el-option label="Yes" value="yes">{{ $t("Yes") }}</el-option>
                  <el-option label="No" value="no">{{ $t("No") }}</el-option>
                </el-select>
              </div>

               <div class="fv-row mb-10">
                <label class="form-label"
                >{{ $t("intelectualproperty") }}</label
                >

                <el-select
                    v-model="selectIntelectualProperty"
                    :placeholder="$t('Select1')"
                    name="intelectual_property"
                >
                  <el-option label="Yes" value="yes">{{ $t("Yes") }}</el-option>
                  <el-option label="No" value="no">{{ $t("No") }}</el-option>
                </el-select>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt55") }}</label><br/>

                <el-select
                    v-model="selectSalesRole"
                    :placeholder="$t('Select1')"
                    name="sales_role"
                >
                  <el-option label="Yes" value="yes">{{ $t("Yes") }}</el-option>
                  <el-option label="No" value="no">{{ $t("No") }}</el-option>
                </el-select>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label"
                >{{ $t("txt82") }}</label
                >
                <input
                    id="tagsinput2"
                    class="form-control form-control-solid"
                    name="countries_home_owner"
                    placeholder=""
                    type="text"
                    value=""
                />
                <!-- <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="countries_home_owner" />
                  </div>
                </div> -->
              </div>

              <div class="fv-row mb-10">
                <label class="form-label"
                  >{{$t("txt83")}}
                </label
                >
                <Field
                    id="tagsinput3"
                    class="form-control form-control-solid"
                    name="countries_close_bonds"
                    placeholder=""
                    type="text"
                    value=""
                />
                <!-- <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="countries_close_bonds" />
                  </div>
                </div> -->
              </div>
              <!-- Note for the employee -->
              <div class="alert alert-dismissible bg-light-primary border border-primary border-dashed d-flex flex-column flex-sm-row w-100 p-5">
                <div class="d-flex flex-column pe-0 pe-sm-10">
                    <h5 class="mb-1 align-center"><b>Note</b></h5>
                    <span class="w-100">
                        {{$t("txt111")}}
                    </span>
                </div>
              </div>
              <!-- End of note -->
            </div>
            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              {{ $t("txt84") }}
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
                >{{ $t("txt85") }}</label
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
                {{ $t("Back") }}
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
                <span class="indicator-label"> {{ $t("Submit") }} </span>
                <span class="indicator-progress">
                  {{ $t("PleaseWait") }}...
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
                {{ $t("Continue") }}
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
import {defineComponent, onMounted, ref, computed} from "vue";
import useUserService from "@/r_services/RService.js";
import Datatable from "@/components/kt-datatable/KTDatatable.vue";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import {useRouter} from "vue-router";
import Tagify from '@yaireo/tagify';
import $ from 'jquery';
import select2 from 'select2'
import {ErrorMessage, Field, Form} from "vee-validate";
import * as yup from 'yup';
import {PasswordMeterComponent} from "@/assets/ts/components";

export default defineComponent({
  name: "onboarding_employer",
  components: {
    Datatable,
    ErrorMessage,
    Field,
    Form,
  },
  props: ['company'],
  data() {
    const step = ref(0);

    const schemas = [
      yup.object({
        email: yup.string().required().email().label("Email"),
        password: yup.string().required().min(8).label("Password"),
      }),
      yup.object({
        name: yup.string().required().label("Name"),
        residency: yup.string().required().label("Country of residency"),
        company: yup.string().required().label("Company"),
        nationality: yup.string().required().label("Nationality"),
        // role: yup.string().required().label("Role in the company"),
        // role1: yup.string().required().label("Role in the company")

      })
    ];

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
      selectIntelectualProperty: null,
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
        console.log(that.data);
        console.log(that.tableData1);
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
      this.userService.createEmployee(this.data).then((resp) => {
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
    goNext(meta) {
      if (meta.touched && meta.valid) {
        this.step += 1;
        this.stepper.goNext();
      }
    },
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase()
      });
    }
  },
});
</script>
<style>
.select2 {
  width: 100% !important;
}

.select2-selection,
.select2-selection--single {
  display: block;
  width: 100% !important;
  padding: 0.5rem 1rem;
  height: 40px !important;
  font-size: 1.1rem;
  font-weight: 500;
  line-height: 1.5;
  color: #5e6278;
  background-color: #ffffff;
  background-clip: padding-box;
  border: 1px solid #e4e6ef;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  border-radius: 0.475rem;
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 8%);
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;

  background-color: #f5f8fa !important;
  border-color: #f5f8fa !important;
  color: #5e6278;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.select2-selection__arrow {
  height: 36px !important;
}

.select2-dropdown,
.select2-dropdown--below {
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 8%);
  border-color: #f5f8fa !important;
  background-color: #f5f8fa !important;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.select2-search__field {
  display: block;
  color: #5e6278;
  background-color: #ffffff;
  background-clip: padding-box;
  border: 1px solid #e4e6ef;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  border-radius: 0.475rem;
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 8%);
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.align-center{
  text-align: center;
}
</style>
