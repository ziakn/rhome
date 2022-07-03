<template>
   <div class="card card-custom">
  <ChangePassword></ChangePassword>

  <ChangeEmail></ChangeEmail>

  <div class="card-header py-3 ">
    <div class="card-title align-items-start flex-column card-header-top">
      <h3 class="card-label font-weight-bold  font-size-m text-dark">Delete Account</h3>
    </div>
  </div>
    <form class="form">
      <div class="card-body">
        <div class="form-group row text-field-padding">
          <div class="card">
            <div class="card-body p-0">
              <div class="card-px ">
                Deleting your account will result in all related data being deleted irreversibly, as per GDPR.

                <div class="mx-12 my-12">
                  <div class="accordion accordion-icon-toggle" style="text-align: center;" id="kt_accordion">
                    <h3>{{userData.name}}</h3>
                    <h3>{{userData.email}}</h3>
                    <button type="button" class="btn btn-lg btn-danger fw-bolder me-4" data-bs-toggle="modal" data-bs-target="#setstatuspopup" >Delete</button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
    <!-- start of set status modal -->
                      <div class="modal fade" tabindex="-1" id="setstatuspopup">
                        <div class="modal-dialog">
                          <div class="modal-content">
                            <div class="modal-header">
                              <div class="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal" aria-label="Close">
                                <span class="svg-icon svg-icon-2x"></span>
                              </div>
                            </div>
                            <div class="modal-body"><h4 class="text-center">{{$t("txt13")}}</h4> {{$t("txt13_2")}} </div>
                            <div class="modal-footer">
                              <button type="button" class="btn btn-light" data-bs-dismiss="modal" @click="close()">{{$t("Close")}}</button>
                              <button type="button" @click="deleteAccount()" class="btn btn-success" data-bs-dismiss="modal"
                                    >{{$t("Yes")}}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <!-- end of set status modal -->
  </div>
     

</template>

<script lang="ts">
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";
import ChangePassword from "./ChangePassword.vue";
import ChangeEmail from "./ChangeEmail.vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";


export default defineComponent({
  components: {
    ChangePassword,
    ChangeEmail,
  },
  data() {
    return {
      userData: {},
    }
  },
  mounted() {
    useUserService.getUserData().then((data) => {
      this.userData = data;
    });
    setCurrentPageBreadcrumbs("Account Settings", []);
  },
  methods: {
    deleteAccount() {
     useUserService.deleteAccount(this.userData.id);
    }
  },
  setup() {
    const deleteAccout = async (userData) => {
        console.log('delete account');
        console.log(userData);
    };

    return {
      deleteAccout,
    };
  },
});
</script>
