<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <div style="display: inline-block; text-align: left">
          <div class="flex-column" data-kt-stepper-element="content">
            <div class="fv-row mb-10">
              <label class="form-label">Name</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="name"
                placeholder=""
                :value="profile_data.name"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">Company you work for</label>
              <select
                class="form-control form-select form-control-solid"
                name="company"
                data-control="select2"
                data-placeholder="Select a company"
                id="companyselect"
              >
                <option></option>
              </select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">Residency</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="residency"
                placeholder=""
                value=""
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">Citizenship (multiple possible)</label>
              <!--<input type="text" id="tagsinput" class="form-control form-control-solid" name="nationality" placeholder="" value=""/>-->
              <input
                class="form-control form-control-solid"
                value=""
                id="tagsinput"
                name="nationality"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">Company Role</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="role"
                placeholder=""
                value=""
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >Do you have signatory rights within your company?</label
              >

              <el-select
                v-model="selectSignatoryRights"
                placeholder="Select..."
                name="signatory_rights"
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
                placeholder="Select..."
                name="leadership_role"
              >
                <el-option label="Yes" value="yes">Yes</el-option>
                <el-option label="No" value="no">No</el-option>
              </el-select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">Countries where you own property</label>
              <input
                type="text"
                id="tagsinput2"
                class="form-control form-control-solid"
                name="countries_home_owner"
                placeholder=""
                value=""
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >Countries you have close bonds with (e.g. family, estate,
                ...)</label
              >
              <input
                type="text"
                id="tagsinput3"
                class="form-control form-control-solid"
                name="countries_close_bonds"
                placeholder=""
                value=""
              />
            </div>
          </div>
          <!-- <Datatable :table-header="tableHeader" :table-data="profile_data" :rows-per-page="50" :enable-items-per-page-dropdown="false">
              <template v-slot:cell-key="{ row: kpi }">
                {{ kpi.key }}
              </template>
              <template v-slot:cell-value="{ row: kpi }">
                  <div v-if="kpi.key == 'Allowed Countries' || kpi.key == 'Allowed Timezones'">
                      <span v-for="tag in JSON.parse(kpi.value)" :key="tag" class="badge badge-primary badge-lg mx-1 my-1">{{ tag }}</span>
                  </div>
                  <div v-else>
                    {{ kpi.value }}
                  </div>
              </template>
            </Datatable> -->
        </div>
      </div>

      <div class="text-center px-5">
        <img
          src="/media/illustrations/dozzy-1/10.png"
          alt=""
          class="mw-100 mh-300px"
        />
      </div>
    </div>
  </div>
</template>

<script lang="js">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
// import {
//   defaultStepperOptions,
//   StepperComponent,
// } from "@/assets/ts/components/_StepperComponent";
// import Datatable from "@/components/kt-datatable/KTDatatable.vue";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import { useRouter } from "vue-router";
import Tagify from "@yaireo/tagify";
import $ from "jquery";
import select2 from "select2";
// import Datatable from "@/components/kt-datatable/KTDatatable.vue";

export default defineComponent({
  name: "edit_profile_employee",
  components: {
    // Datatable,
  },
  data() {
    return {
      profile_data: [],
      comments: "",
      userService: null,
      selectSignatoryRights: null,
      selectLeadershipRole: null,
      stepper: null,
      router: null,
    };
  },
  props: {
    uid: {
      default: -1,
    },
  },
  created() {
    this.userService = useUserService;
    this.router = useRouter();
  },
  mounted() {
    // this.profile_data.length = 0;
    var that = this;
    this.userService.getEmployerAccount(this.uid).then((data) => {
      for (var i in data) {
        var key = i;
        var val = data[i];
        if (
          key != "password" &&
          key != "comments" &&
          key != "id" &&
          key != "ts"
        ) {
          this.profile_data[key] = val;
        }
      }
      setCurrentPageBreadcrumbs(data["name"], ["Employer"]);
    });
    console.log(this.profile_data);
    var selected=0
    this.userService.getCompanies().then((data) => {
      console.log(data);
      var el = document.querySelector("#companyselect");
      for (var i in data) {
        var option = document.createElement("option");
        option.text = data[i];
        el.add(option);
        if (data[i] ==this.profile_data["company"]){
          selected=i;
        }
        // el.val(this.profile_data["company"]);
      }
    });

    $("#companyselect").select2();
    $("#companyselect").select2("val", selected);
    //select2(document.querySelector('#companyselect'));

    var inputElm = document.querySelector("#tagsinput");
    var tagify = new Tagify(inputElm);

    var inputElm2 = document.querySelector("#tagsinput2");
    var tagify2 = new Tagify(inputElm2);

    var inputElm3 = document.querySelector("#tagsinput3");
    var tagify3 = new Tagify(inputElm3);

    // var element = document.querySelector("#kt_stepper_example_basic");
    // // var stepper = new StepperComponent(element as HTMLElement, defaultStepperOptions);
    // this.stepper = new StepperComponent(element, defaultStepperOptions);
    // var that = this;
    // this.stepper.on("kt.stepper.next", function (stepper_) {
    //   that.stepper.goNext();
    //   if (that.stepper.currentStepIndex == 3) {
    //     // Save on remote
    //     // var el = document.querySelector("#kt_stepper_example_basic_form");
    //     console.log(document.forms[0]);
    //     const formData = new FormData(document.forms[0]);//getElementById('kt_stepper_example_basic_form'))
    //     // that.tableData1 = [];
    //     that.tableData1.length = 0;
    //     that.data.length = 0;
    //     for (var pair of formData.entries()) {
    //       console.log(pair[0] + ': ' + pair[1]);

    //       if (pair[0] == "nationality") {
    //         that.data[pair[0]] = tagify.value.map((tag) => tag["value"]);
    //       } else if (pair[0] == "countries_home_owner") {
    //         that.data[pair[0]] = tagify2.value.map((tag) => tag["value"]);
    //       } else if (pair[0] == "countries_close_bonds") {
    //         that.data[pair[0]] = tagify3.value.map((tag) => tag["value"]);
    //       } else if (pair[0] == "comments") {
    //         that.data[pair[0]] = that.comments;
    //       } else {
    //         that.data[pair[0]] = pair[1];
    //       }

    //       console.log(that.data[pair[0]]);
    //       if (pair[0] != "password" && pair[0] != "comments") {
    //         that.tableData1.push({"key": that.capitalize(pair[0].replaceAll("_", " ")), "value": that.data[pair[0]]});
    //       }
    //     }
    //     console.log(that.data);
    //     console.log(that.tableData1);
    //   }
    // });
    // this.stepper.on("kt.stepper.previous", function (stepper_) {
    //   that.stepper.goPrev();
    // });

    // });
  },
  methods: {
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase();
      });
    },
  },
  setup() {
    return {
      getIllustrationsPath,
    };
  },
});
</script>
