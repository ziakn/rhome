<template>
  <div class="card">
    <div class="card-body p-0">

      <div class="card-px text-center pt-5 mt-10">
        <div style="display:inline-block;text-align:left">
            Invite an employee of your organization to join rhome.<br>
            After a successful signup, the employee will show up in the 
          <router-link to="/list_employees" class="link-primary fw-bolder">
            general list of employees
          </router-link>.
        </div>
      </div>

      <div class="card-px text-center py-20 my-10">
        <div style="display: inline-block; text-align: left">
          <form action="" method="post" id="SendInvite">
            <div class="fv-row mb-10">
              <label class="form-label">Name</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="name"
                placeholder=""
                value=""
              />
            </div>

            <div class="fv-row mb-10">
              <label class="form-label">Email</label>
              <input
                type="text"
                class="form-control form-control-solid"
                name="email"
                placeholder=""
                value=""
              />
            </div>
          </form>
          <div class="d-flex justify-content-center">
            <button
              type="button"
              class="btn btn-light btn-active-light-primary mx-1"
              @click="this.$router.go(-1)"
            >
              Back
            </button>
            <button type="button" class="btn btn-primary mx-1" @click="submit">
              Save Profile
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script lang="js">
import { defineComponent,  } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "invite_employee",
  components: {
    // Datatable,
  },
  data() {
    return {
      company_name:'',
      data:{}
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
    this.userService.getEmployerAccount(this.uid).then((data) => {
      this.company_name = data.name
      setCurrentPageBreadcrumbs(data["name"], ["Employee"]);
    });

  },
  methods: {
    submit() {
      var that = this;
      const formData = new FormData(document.forms.SendInvite);
      //  that.data.length = 0;
        for (var pair of formData.entries()) {
          console.log(pair[0] + ': ' + pair[1]);
          that.data[pair[0]] = pair[1];
        }
        that.data['company_name'] = that.company_name;
        console.log(that.data);
        this.userService.inviteEmployee(this.data).then((resp) => {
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
            text: "An invitation was sent via email.",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({ name: "dashboard_employer_list_employees" });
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
</style>
