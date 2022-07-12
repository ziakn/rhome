<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px text-center py-20 my-10">
        <div style="display: inline-block; text-align: left">
          <form action="" method="post" id="EditProfile">
            <div class="fv-row mb-10">
              <label class="form-label">{{$t("LegalCompanyName")}}</label>
              <input
                  type="text"
                  class="form-control form-control-solid"
                  name="name"
                  :value="profile_data.name"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("City")}}</label>
              <input
                  type="text"
                  class="form-control form-control-solid"
                  name="city"
                  :value="profile_data.city"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("LegalCompanyAddress")}}</label>
              <input
                  type="text"
                  class="form-control form-control-solid"
                  name="address"
                  :value="profile_data.address"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("Industry")}}</label>
              <input
                  type="text"
                  class="form-control form-control-solid"
                  name="industry"
                  :value="profile_data.industry"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("NumberOfEmployees")}}</label>
              <input
                  type="number"
                  class="form-control form-control-solid"
                  name="employees"
                  :value="profile_data.employees"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("txt59")}}</label><br />

              <el-select
                  v-model="profile_data.iso_certified"
                  placeholder="Select..."
                  name="iso_certified"
              >
                <el-option label="Yes" value="yes">{{$t("Yes")}}</el-option>
                <el-option label="No" value="no">{{$t("No")}}</el-option>
              </el-select>
            </div>
            <div class="fv-row mb-10">
              {{$t("txt60")}}
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("txt61")}}</label>
              <input
                  type="number"
                  class="form-control form-control-solid"
                  name="allowed_days"
                  :value="profile_data.allowed_days"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("DisallowedCountries")}}</label>
              <select
                  class="form-control form-select form-control-solid"
                  name="disallowed_countries"
                  data-control="select2"
                  data-placeholder="Select disallowed countries..."
                  id="countryselect"
                  multiple="multiple"
              >
                <option></option>
              </select>
            </div>

             <div class="fv-row mb-10">
              <label class="form-label">{{$t("companylegalentities")}}</label>
              <select
                  class="form-control form-select form-control-solid"
                  name="legal_entity"
                  data-control="select2"
                  data-placeholder="Select  countries..."
                  id="countryselect3"
                  multiple="multiple"
              >
                <option></option>
              </select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("AllowedTimezones")}}</label>
              <el-select
                  v-model="selectValTimezones"
                  id="selectValTimezones"
                  name="allowed_timezones"
                  multiple="multiple"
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
                <el-option label="No preference" value="No preference"
                >{{$t("NoPreference")}}
                </el-option
                >
              </el-select>
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">{{$t("txt62")}}</label>
              <input
                  type="number"
                  class="form-control form-control-solid"
                  name="allowed_coming_home_span"
                  :value="profile_data.allowed_coming_home_span"
              />
            </div>
            <div class="fv-row mb-10">
              <label class="fs-6 fw-bold mb-2"
              >{{$t("txt63")}}</label>
              <el-input
                  v-model="comment"
                  type="textarea"
                  rows="5"
                  name="comment"
              />
            </div>

            <div class="fv-row mb-10">
              <label class="fs-6 fw-bold mb-2"
              >{{$t("txt91")}}</label>
              <el-input
                  v-model="other_rules"
                  type="textarea"
                  rows="5"
                  name="other_rules"
              />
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
import {defineComponent} from "vue";
import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import {useRouter} from "vue-router";
import $ from "jquery";
import select2 from 'select2'
// import prepareEmployerData from "@/util.js"

export default defineComponent({
  name: "edit_profile_employer",
  components: {},
  data() {
    return {
      profile_data: {},
      router: null,
      data: {},
      comment: "",
      other_rules: "",
      userService: null,
      selectValCountries: null,
      selectValTimezones: null,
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
    var that = this;
    useUserService.getEmployerAccount(this.uid).then((data) => {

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
      this.selectValTimezones = JSON.parse(data["allowed_timezones"]);
      console.log(this.selectValTimezones)
      this.comment = data["comment"]
      this.other_rules = data["other_rules"]

      setCurrentPageBreadcrumbs(data["name"], ["Employer"]);

      this.userService.getCountries().then((data2) => {
        var el = document.querySelector("#countryselect");
        for (var i in data2) {
          var option = document.createElement("option");
          option.text = data2[i];
          el.add(option);
        }
        $('#countryselect').select2();
        $("#countryselect").val(JSON.parse(data["disallowed_countries"])).change();
      });
      
      this.userService.getCountries().then((data3) => {
        var el3 = document.querySelector("#countryselect3");
        for (var i in data3) {
          var option3 = document.createElement("option");
          option3.text = data3[i];
          el3.add(option3);
        }
        $('#countryselect3').select2();
        $("#countryselect3").val(JSON.parse(data["legal_entity"])).change();
      });
      
    });
  },
  methods: {
    submit() {
      var that = this;
      const formData = new FormData(document.forms.EditProfile);
      // that.data.length = 0;

        // prepareEmployerData(
        //     [],
        //     that.data,
        //     formData,
        //     that.selectValTimezones,
        //     that.selectValCountries,
        //     that.comment,
        //     that.other_rules, $
        // );


      for (var pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);

        if (pair[0] == "disallowed_countries") {
          that.data[pair[0]] = $("#countryselect").select2("val");
        } else if (pair[0] == "legal_entity") {
          that.data[pair[0]] = $("#countryselect3").select2("val");
        } else if (pair[0] == "allowed_timezones") {
          that.data[pair[0]] = that.selectValTimezones;
        } else if (pair[0] == "comments") {
          that.data["comment"] = that.comments;
        } else {
          that.data[pair[0]] = pair[1];
        }

        console.log(that.data[pair[0]]);
      }
      console.log(1);
      console.log(that.data);
      console.log(2);
      this.userService.editEmployer(this.data).then((resp) => {
     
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
            that.router.push({name: "profile_employer"});
          });
        }
      });
    },
  },
});
</script>
