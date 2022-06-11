<template>
 
											<!--begin::Header-->
											<div class="card-header py-3">
												<div class="card-title align-items-start flex-column card-header-top">
													<h3 class="card-label font-weight-bold  font-size-m text-dark">Change Email</h3>
													<!-- <span class="text-muted font-weight-bold font-size-sm mt-1">Change your account password</span> -->
												</div>
												<!-- <div class="card-toolbar">
													<button type="reset" class="btn btn-success mr-2">Save Changes</button>
													<button type="reset" class="btn btn-secondary">Cancel</button>
												</div> -->
											</div>
											<!--end::Header-->
											<!--begin::Form-->
											<form class="form">
												<div class="card-body" style="text-align:center;">
												<span style="    color: green;" v-if="msg.success">{{msg.success}}</span> 
													<div class="form-group row ">
														<label class="col-xl-3 col-lg-3 col-form-label text-alert">New Email</label>
														<div class="col-lg-9 col-xl-6">
															<input type="text"  v-model="dataList.newEmail" class="form-control form-control-lg form-control-solid"  placeholder="New Email">
													     <!-- <span style="color: red;" v-if="msg.error">{{msg.error}}</span>  -->
													</div>
													</div>
													<div class="form-group row text-field-padding">
														<label class="col-xl-3 col-lg-3 col-form-label text-alert">Current Password</label>
														<div class="col-lg-9 col-xl-6">
															<input type="password" v-model="dataList.currentPassword" class="form-control form-control-lg form-control-solid mb-2"  placeholder="Current Password">
														<span style="color: red;" v-if="msg.error">{{msg.error}}</span> 

															    
														</div>
													</div>
												</div>
												 <div class="form-group row ">
                                                    <div class="col-lg-12 col-xl-10">
												<div class="card-toolbar align-btn">
													<button type="reset" class="btn btn-success mr-2 " @click="changeEmail()">Save Changes</button>
												</div>
												</div>
                                                </div>
											</form>
											<!--end::Form-->
									
</template>
<script lang="ts">
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";


export default defineComponent({
	name:"change-email",
components:{
},
props:{
},

watch:{
},

 data() {
    return {
      dataList: {
		  currentPassword:null,
		  newEmail:null,
	  },
	   msg: [], 
    }
  },
methods:{
	changeEmail(){
		if((this.dataList.currentPassword.length > 0 && this.dataList.newEmail.length > 0) )
		{

		useUserService.changeEmail(this.dataList).then((resp) => {
			if(resp.success)
			{
				this.msg.success =resp.success;
				this.close();
			}
			else
			{
				this.msg.error = resp.error ;
			}
	 });
		}


	},

   close()
   {
		this.dataList.currentPassword ='';
		this.dataList.newEmail ='';
		setTimeout(() => {
		this.msg=[];
		}, 1000);
   }
},

});

</script>