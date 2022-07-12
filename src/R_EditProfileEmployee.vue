<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <div style="display: inline-block; text-align: left">
          <form action="" method="post" id="EditProfile">
            <div class="fv-row mb-10">
              <label class="form-label">{{$t("Name")}}</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="name"
                placeholder=""
                :value="profile_data.name"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("txt51")}}</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="company"
                placeholder=""
                :value="profile_data.company"
                disabled
              />
            </div>
            <!-- <div class="fv-row mb-10">
              <label class="form-label">Company you work for</label>
              <select
                class="form-control form-select form-control-solid"
                name="company"
                data-control="select2"
                id="companyselect"
              >
                <option></option>
              </select>
            </div> -->

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("Residency")}}</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="residency"
                placeholder=""
                :value="profile_data.residency"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("txt52")}}</label>
              <!--<inp"ut type="text" id="tagsinput" class="form-control form-control-solid" name="nationality" placeholder="" value=""/>-->
              <input
                class="form-control form-control-solid"
                :value="profile_data.nationality"
                id="tagsinput"
                name="nationality"
              />
            </div>

              <div class="fv-row mb-10">
                <label class="form-label">{{$t("CompanyRole")}}</label>
                    <select
                    class="form-control form-select form-control-solid"
                    name="role"
                    data-control="select2"
                    :data-placeholder="$t('CompanyRole1')"
                    id="roleselect"
                    >
                    <option></option>
                </select>
              </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >{{$t("txt53")}}</label
              >
              <br />

              <el-select
                v-model="selectSignatoryRights"
                :placeholder="$t('Select1')"
                name="signatory_rights"
              >
                <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                <el-option label="No" value="no">{{$t("No")}}</el-option>
              </el-select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >{{$t("intelectualproperty")}}</label
              >
              
              <br />

              <el-select v-model="selectIntelectualProperty" name="intelectual_property" :placeholder="$t('Select1')">
                <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                <el-option label="No" value="no">{{$t("No")}}</el-option>
              </el-select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >{{$t("txt54")}}</label
              >
              
              <br />

              <el-select v-model="selectLeadershipRole" name="leadership_role" :placeholder="$t('Select1')">
                <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                <el-option label="No" value="no">{{$t("No")}}</el-option>
              </el-select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >{{$t("txt55")}}</label
              >
              <br>

              <el-select v-model="selectSalesRole" name="sales_role" :placeholder="$t('Select1')">
                <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                <el-option label="No" value="no">{{$t("No")}}</el-option>
              </el-select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("txt56")}}</label>
              <input
                type="text"
                id="tagsinput2"
                class="form-control form-control-solid"
                name="countries_home_owner"
                placeholder=""
                :value="profile_data.countries_home_owner"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label"
                >{{$t("txt57")}}
                ...)</label
              >
              <input
                type="text"
                id="tagsinput3"
                class="form-control form-control-solid"
                name="countries_close_bonds"
                placeholder=""
                :value="profile_data.countries_close_bonds"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="fs-6 fw-bold mb-2"
                >{{$t("txt58")}}</label
              >
              <!-- <el-form-item> -->
              <el-input
                v-model="comment"
                type="textarea"
                rows="5"
                name="comment"
              />
              <!-- </el-form-item> -->
            </div>
          </form>
          <div class="d-flex justify-content-center">
            <button
              type="button"
              class="btn btn-light btn-active-light-primary mx-1"
              @click="this.$router.go(-1)"
            >
              {{$t("Back")}}
            </button>
            <button type="button" class="btn btn-primary mx-1" @click="submit">
              {{$t("SaveProfile")}}
            </button>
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
import useUserService from "@/r_services/RService.js";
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
      profile_data: {},
      comment: "",
      userService: null,
      selectSignatoryRights: null,
      selectLeadershipRole: null,
      selectIntelectualProperty: null,
      selectSalesRole: null,
      router: null,
      data: {},
      tagify: null,
      tagify2: null,
      tagify3: null,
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
    this.userService.getEmployeeAccount(this.uid).then((data) => {
      console.log(data);
      for (var i in data) {
        var key = i;
        var val = data[i];
        if (
          key != "password" &&
          key != "comment" &&
          key != "id" &&
          key != "company_details" &&
          key != "ts"
        ) {
          this.profile_data[key] = val;
        }
      }
      this.selectSignatoryRights = data["signatory_rights"]
      this.selectLeadershipRole = data["leadership_role"]
      this.selectIntelectualProperty = data["intelectual_property"]
      this.selectSalesRole = data["sales_role"]
      this.comment = data["comment"]
      setCurrentPageBreadcrumbs(data["name"], ["Employee"]);
    });
    console.log(this.profile_data);
    
    const userService = this.userService

     $('#roleselect').select2({
  ajax: {
    delay: 250,
    transport: function (params, success, failure) {
      // this.userService.getRoles().then(data)
      console.log(params.data.term)
      userService.getRoles(params.data.term)
    // .then(result => result.toString())
    .then(result => result.map(item => ({id:item, text:item})))
    .then(data => ({results : data}))
    .then(result=> {
      console.log(result)
      success(result)
      })
    .catch(failure)
    },
    },
    minimumInputLength: 1,
    tags: true,
    
})
    // var selected=0
    // this.userService.getCompanies().then((data) => {
    //   console.log(data);
    //   var el = document.querySelector("#companyselect");
    //   for (var i in data) {
    //     var option = document.createElement("option");
    //     option.text = data[i];
    //     el.add(option);
    //     if (data[i] == this.profile_data["company"]){
    //       selected=data[i];
    //     }
    //     $("#companyselect").val(selected).change();
    //   }
    // });
    // $("#companyselect").select2();

    var inputElm = document.querySelector("#tagsinput");
    this.tagify = new Tagify(inputElm);

    var inputElm2 = document.querySelector("#tagsinput2");
    this.tagify2 = new Tagify(inputElm2);

    var inputElm3 = document.querySelector("#tagsinput3");
    this.tagify3 = new Tagify(inputElm3);

  },
  methods: {
    capitalize(str) {
      return str.replace(/\b\w/g, function (l) {
        return l.toUpperCase();
      });
    },
    submit() {
      var that = this;
      const formData = new FormData(document.forms.EditProfile);
      //  that.data.length = 0;
        for (var pair of formData.entries()) {
          console.log(pair[0] + ': ' + pair[1]);

          if (pair[0] == "nationality") {
            that.data[pair[0]] = that.tagify.value.map((tag) => tag["value"]);
          } else if (pair[0] == "countries_home_owner") {
            that.data[pair[0]] = that.tagify2.value.map((tag) => tag["value"]);
          } else if (pair[0] == "countries_close_bonds") {
            that.data[pair[0]] = that.tagify3.value.map((tag) => tag["value"]);
          } else if (pair[0] == "comment") {
            that.data[pair[0]] = that.comment;
          } else {
            that.data[pair[0]] = pair[1];
          }

          console.log(that.data[pair[0]]);
        }
        console.log(that.data);
        this.userService.editEmployee(this.data).then((resp) => {
        console.log(resp);
        console.log(that.data.name)
        if ("error" in resp) {
          Swal.fire({
            text: "Could not complete request: " + resp["error"],
            icon: "error",
            buttonsStyling: false,
            confirmButtonText: "Ok.",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          });
        } else {
          Swal.fire({
            text: "You have successfully updated your profile!",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({ name: "profile_employee" });
          });
        }
      });
    }
  },
  setup() {
    return {
      getIllustrationsPath,
    };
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
</style>
