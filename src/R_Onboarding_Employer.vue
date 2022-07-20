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
              <h3 class="stepper-title">{{ $t("Company") }}</h3>
            </div>
            <!--end::Label-->
          </div>
          <!--end::Step 2-->

          <!--begin::Step 3-->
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
              <h3 class="stepper-title">{{ $t("Policy") }}</h3>
            </div>
            <!--end::Label-->
          </div>
          <!--end::Step 3-->

          <!--begin::Step 4-->
          <div class="stepper-item mx-2 my-4" data-kt-stepper-element="nav">
            <!--begin::Line-->
            <div class="stepper-line w-40px"></div>
            <!--end::Line-->

            <!--begin::Icon-->
            <div class="stepper-icon w-40px h-40px">
              <i class="stepper-check fas fa-check"></i>
              <span class="stepper-number">4</span>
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
          <!-- <p v-if="hs">{{ handleSubmit }}</p> -->
          <!--begin::Group-->
          <div class="mb-5">
            <!--begin::Step 1-->
            <div class="flex-column current" data-kt-stepper-element="content">
              <!--begin::Input group-->
              <div class="fv-row mb-10">
                <!--begin::Label-->
                <label class="form-label">{{ $t("EMail") }} *</label>
                <!--end::Label-->

                <!--begin::Input-->
                <Field
                    class="form-control form-control-solid"
                    name="email"
                    placeholder="user@company.com"
                    type="email"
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
                <label class="form-label">{{ $t("Password") }} *</label>
                <!--end::Label-->

                <!--begin::Input-->
                <Field
                    class="form-control form-control-solid"
                    name="password"
                    placeholder=""
                    type="password"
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
                <label class="form-label">{{ $t("LegalCompanyName") }} *</label>
                <Field
                    class="form-control form-control-solid"
                    name="name"
                    placeholder=""
                    type="text"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="name"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt86") }} *</label>

                <select
                    id="countryselect2"
                    :data-placeholder="$t('Select2')"
                    class="form-control form-select form-control-solid"
                    data-control="select2"
                    name="country"
                >
                  <option></option>
                </select>
              </div>

             

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("City") }} *</label>
                <Field
                    class="form-control form-control-solid"
                    name="city"
                    placeholder=""
                    type="text"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="city"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("LegalCompanyAddress") }} *</label>
                <Field
                    class="form-control form-control-solid"
                    name="address"
                    placeholder=""
                    type="text"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="address"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("Industry") }} *</label>
                <Field
                    class="form-control form-control-solid"
                    name="industry"
                    placeholder=""
                    type="text"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="industry"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("NumberOfEmployees") }} *</label>
                <Field
                    class="form-control form-control-solid"
                    name="employees"
                    placeholder=""
                    type="number"
                    @keydown.enter="goNext"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="employees"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt59") }}</label><br/>

                <el-select
                    v-model="selectIsoCertified"
                    :placeholder="$t('Select1')"
                    name="iso_certified"
                >
                  <el-option label="Yes" value="yes">{{ $t("Yes") }}</el-option>
                  <el-option label="No" value="no">{{ $t("No") }}</el-option>
                </el-select>
              </div>
            </div>

            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              <div class="fv-row mb-10">
                {{ $t("txt87") }}
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt88") }}</label>
                <Field
                    class="form-control form-control-solid"
                    name="allowed_days"
                    placeholder=""
                    type="number"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="allowed_days"/>
                  </div>
                </div>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt89") }}</label>

                <select
                    id="countryselect"
                    :data-placeholder="$t('Select3')"
                    class="form-control form-select form-control-solid"
                    data-control="select2"
                    multiple="multiple"
                    name="disallowed_countries"
                >
                  <option></option>
                </select>
              </div>
              
              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("companylegalentities") }}</label>

                <select
                    id="countryselect3"
                    :data-placeholder="$t('Select2')"
                    class="form-control form-select form-control-solid"
                    data-control="select2"
                    multiple="multiple"
                    name="legal_entity"
                >
                  <option></option>
                </select>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("AllowedTimezones") }}</label>
                <el-select
                    v-model="selectValTimezones"
                    multiple="multiple"
                    name="allowed_timezones"
                    placeholder="Select allowed timezones..."
                    style="width: 100%"
                >
                  <el-option label="±1" value="±1">±1</el-option>
                  <el-option label="±2" value="±2">±2</el-option>
                  <el-option label="±3" value="±3">±3</el-option>
                  <el-option label="±4" value="±4">±4</el-option>
                  <el-option label="±5" value="±5">±5</el-option>
                  <el-option label="±6" value="±6">±6</el-option>
                  <el-option label="±7" value="±7">±7</el-option>
                  <el-option label="±8" value="±8">±8</el-option>
                  <el-option label="±9" value="±9">±9</el-option>
                  <el-option label="±10" value="±10">±10</el-option>
                  <el-option label="±11" value="±11">±11</el-option>
                  <el-option :label="$t('NoPreference')" :value="$t('NoPreference')"
                  >{{ $t("NoPreference") }}
                  </el-option
                  >
                </el-select>
              </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{ $t("txt90") }}</label>
                <Field
                    class="form-control form-control-solid"
                    name="allowed_coming_home_span"
                    placeholder=""
                    type="number"
                    @keydown.enter="goNext"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="allowed_coming_home_span"/>
                  </div>
                </div>
              </div>

              <div class="d-flex flex-column mb-8 mt-5">
                <label class="fs-6 fw-bold mb-2"
                >{{ $t("txt91") }}</label
                >
                <el-input
                    v-model="other_rules"
                    :placeholder="$t('txt109')"
                    name="other_rules"
                    rows="5"
                    type="textarea"
                />
              </div>
            </div>

            <!--begin::Step 1-->

            <!--begin::Step 1-->
            <div class="flex-column" data-kt-stepper-element="content">
              {{ $t("txt92") }}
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
                      kpi.key == 'Allowed Countries' ||
                      kpi.key == 'Allowed timezones' ||
                      kpi.key == 'No-Go countries'   ||
                      kpi.key == 'Legal entity'     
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
                >{{ $t("txt93") }}</label
                >
                <el-input
                    v-model="comment"
                    name="comment"
                    placeholder="E.g. My employees are not allowed to travel outside of the EU"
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
                  :disabled="!(meta.dirty && meta.valid)"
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
import {defineComponent, computed, ref} from "vue";
import useUserService from "@/r_services/RService.js";
import Datatable from "@/components/kt-datatable/KTDatatable.vue";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import {useRouter} from "vue-router";
import $ from 'jquery';
import select2 from 'select2'
import {ErrorMessage, Field, Form} from "vee-validate";
import * as yup from 'yup';
import {PasswordMeterComponent} from "@/assets/ts/components";
import prepareEmployerData from "@/util.js"

export default defineComponent({
  name: "onboarding_employer",
  components: {
    Datatable,
    ErrorMessage,
    Field,
    Form,
  },
  data() {
    const step = ref(0);
    const schemas = [
      yup.object({
        email: yup.string().required().email().label("Email"),
        password: yup.string().required().min(8).label("Password"),
      }),
      yup.object({
        name: yup.string().required().label("Name"),
        address: yup.string().required().label("Address"),
        city: yup.string().required().label("City"),
        // country: yup.string().required().label("Country"),
        industry: yup.string().required().label("Industry"),
        employees: yup.number().required().label("Number of employees"),
      }),
      yup.object({
        // allowed_days: yup.number().required().label("Allowed Remote days"),
        // allowed_coming_home_span: yup.number().required().label("Allowed Coming Home Span"),
      })
    ]

    const currentSchema = computed(() => {
      // console.log(step.value);
      // console.log(schemas);
      // console.log(schemas[step.value]);
      return schemas[step.value];
    });

    function next_step() {
      console.log(schemas[step.value]);
      var x = new FormData(document.forms[0]);
      var y = Object.fromEntries(x.entries());
      console.log(x);
      schemas[step.value].validate(y).then(() => {
        step.value++;
        this.stepper.goNext();
        console.log(step.value);
      }).catch(error => {
        console.log(error)
      });
    }

    function prev_step() {
      if (!(step.value <= 0)) {
        step.value--;
      }
    }

    return {
      step,
      schemas,
      currentSchema,
      next_step,
      prev_step,
      // hs:false,
      country: "",
      countries: [],
      userService: null,
      comment: "",
      other_rules: "",
      selectValCountries: null,
      selectValTimezones: ["No preference"],
      legal_entity: [],
      stepper: null,
      selectIsoCertified: null,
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
    this.userService.getCountries().then((data) => {
      var el = document.querySelector("#countryselect");
      var el2 = document.querySelector("#countryselect2");
      var el3 = document.querySelector("#countryselect3");
      for (var i in data) {
        var option = document.createElement("option");
        option.text = data[i];
        el.add(option);

        var option2 = document.createElement("option");
        option2.text = data[i];
        el2.add(option2);

         var option3 = document.createElement("option");
        option3.text = data[i];
        el3.add(option3);
      }
    });

    $('#countryselect').select2();
    $('#countryselect2').select2();
    $('#countryselect3').select2();

    PasswordMeterComponent.bootstrap();
    var element = document.querySelector("#kt_stepper_example_basic");
    this.stepper = new StepperComponent(element, defaultStepperOptions);
    var that = this;
    this.stepper.on("kt.stepper.next", function (stepper_) {
      if (that.stepper.currentStepIndex == 4) {
        console.log(document.forms[0]);
        const formData = new FormData(document.forms[0]);//getElementById('kt_stepper_example_basic_form'))
        that.tableData1 = [];

        // prepareEmployerData(
        //     that.tableData1,
        //     that.data,
        //     formData,
        //     that.selectValTimezones,
        //     that.selectValCountries,
        //     that.comment,
        //     that.other_rules,
        //     $
        // );

        that.tableData1.length = 0;
        that.data.length = 0;
        var foundSelect2 = false;
        for (var pair of formData.entries()) {
          console.log(pair[0] + ': ' + pair[1]);

          if (pair[0] == "disallowed_countries") {
            // that.data[pair[0]] = that.selectValCountries;
            that.data[pair[0]] = $("#countryselect").select2("val");
          } else if (pair[0] == "allowed_timezones") {
            console.log(that.selectValTimezones);
            that.data[pair[0]] = that.selectValTimezones;
          } else if (pair[0] == "comment") {
            that.data["comment"] = that.comment;
          } else if (pair[0] == "other_rules") {
            that.data["other_rules"] = that.other_rules;
          } else {
            that.data[pair[0]] = pair[1];
          }

          console.log(that.data[pair[0]]);
          // if (pair[0] == "disallowed_countries" && !foundSelect2) {
          //   that.tableData1.push({"key": that.capitalize(pair[0].replaceAll("_", " ")), "value": that.data[pair[0]]});
          // }
          // if (pair[0] != "password" && pair[0] != "comments" && pair[0] != "disallowed_countries") {
          //   that.tableData1.push({"key": that.capitalize(pair[0].replaceAll("_", " ")), "value": that.data[pair[0]]});
          // }

          if (pair[0] == "disallowed_countries") {
            foundSelect2 = true;
          }
        }

        that.tableData1.push({"key": "Name", "value": that.data["name"]});
        that.tableData1.push({"key": "E-Mail", "value": that.data["email"]});
        that.tableData1.push({"key": "Country", "value": that.data["country"]});
        that.tableData1.push({"key": "Address", "value": that.data["address"]});
        that.tableData1.push({"key": "City", "value": that.data["city"]});
        that.tableData1.push({"key": "Industry", "value": that.data["industry"]});
        that.tableData1.push({"key": "Employees", "value": that.data["employees"]});
        that.tableData1.push({"key": "Number of allowed days", "value": that.data["allowed_days"]});
        if (!("disallowed_countries" in that.data)) {
          that.data["disallowed_countries"] = [];
          that.tableData1.push({"key": "No-Go countries", "value": []});
        } else {
          that.tableData1.push({"key": "No-Go countries", "value": that.data["disallowed_countries"]});
        }
        that.tableData1.push({"key": "Allowed timezones", "value": that.data["allowed_timezones"]});
        that.tableData1.push({
          "key": "Max. Return-to-office time in hours",
          "value": that.data["allowed_coming_home_span"]
        });
        that.tableData1.push({"key": "Other rules", "value": that.data["other_rules"]});

        console.log(that.data);
        console.log(that.tableData1);
        // const formData = new FormData(document.forms[0]);

        prepareEmployerData(
            that.tableData1,
            that.data,
            formData,
            that.selectValTimezones,
            that.selectValCountries,
            that.comment,
            that.other_rules,
            $
        );
      }
    });
    this.stepper.on("kt.stepper.previous", function (stepper_) {
      that.stepper.goPrev();
    });
  },
  methods: {
    submit() {
      var that = this;
      this.userService.createCompany(this.data).then((resp) => {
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
        // this.step += 1;
        this.next_step();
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
