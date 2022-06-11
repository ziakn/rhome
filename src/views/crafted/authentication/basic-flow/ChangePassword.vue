<template>
 
											<!--begin::Header-->
											<div class="card-header py-3">
												<div class="card-title align-items-start flex-column card-header-top">
													<h3 class="card-label font-weight-bold  font-size-m text-dark">Change Password</h3>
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

													<div class="form-group row">
														<label class="col-xl-3 col-lg-3 col-form-label text-alert">Current Password</label>
														<div class="col-lg-9 col-xl-6">
															<input type="password" v-model="dataList.currentPassword" class="form-control form-control-lg form-control-solid mb-2"  placeholder="Current password">
														<span style="color: red;" v-if="msg.error">{{msg.error}}</span> 

															    
														</div>
													</div>
													
													<div class="form-group row text-field-padding">
														<label class="col-xl-3 col-lg-3 col-form-label text-alert">New Password</label>
														<div class="col-lg-9 col-xl-6">
															<input type="password"  v-model="dataList.newPassword" class="form-control form-control-lg form-control-solid"  placeholder="New password">
													     <span style="color: red;" v-if="msg.passwordNotification">{{msg.passwordNotification}}</span> 
													</div>
													</div>
													<div class="form-group row text-field-padding">
														<label class="col-xl-3 col-lg-3 col-form-label text-alert">Verify Password</label>
														<div class="col-lg-9 col-xl-6">
															<input type="password" v-model="dataList.verifyPassword" class="form-control form-control-lg form-control-solid"  placeholder="Verify password">
													     <span style="color: red;" v-if="msg.passwordNotification">{{msg.passwordNotification}}</span> 
														
														</div>
													</div>
												</div>
												 <div class="form-group row ">
                                                    <div class="col-lg-12 col-xl-10">
												<div class="card-toolbar align-btn">
													<button type="reset" class="btn btn-success mr-2 " @click="changePassword()">Save Changes</button>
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
	name:"change-password",
components:{

},
props:{
	error:[],
},

watch:{

'dataList': {
        handler: function (val, oldVal) {

           this.validatePassword();
        },
        deep: true
    }
    
	 

},

 data() {
    return {
      dataList: {
		  currentPassword:null,
		  newPassword:null,
		  verifyPassword:null,
	  },
	   msg: [], 
    }
  },
methods:{
	changePassword(){
		if((this.dataList.newPassword.length > 0 && this.dataList.verifyPassword.length > 0) && (this.dataList.newPassword== this.dataList.verifyPassword ))
		{

		useUserService.changePassword(this.dataList).then((resp) => {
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
	validatePassword(){
		console.log('hii');
      if((this.dataList.newPassword != this.dataList.verifyPassword) )
	  {
		this.msg.passwordNotification = 'New Password and Verify Password Must be same.' ;
	  }
	  else{
		this.msg.passwordNotification ='';
	  }
   } ,
   close()
   {
		this.dataList.currentPassword ='';
		this.dataList.newPassword ='';
		this.dataList.verifyPassword ='';
		setTimeout(() => {
		this.msg=[];
		}, 1000);
   }
},

});

</script>