<template>
  <!--begin::Header-->
  <div class="card-header border-0 pt-8">
    <h3 class="card-title align-items-start flex-column">
      <span class="d-inline-block position-relative mb-2">
        <span class="d-inline-block">{{ $t(titlei18n) }}</span>
        <span
          class="d-inline-block position-absolute h-3px bottom-0 end-0 start-0 bg-primary translate rounded"
        ></span>
      </span>

      <span class="text-muted mt-1 fw-bold fs-7"
        >{{ $t("txt45") }} {{ data.length }} {{ $t("requests") }}</span
      >
    </h3>
    <div class="card-toolbar"></div>
  </div>
  <!--end::Header-->

  <!--begin::Body-->
  <div class="card-body py-3">
    <!--begin::Table container-->
    <div class="table-responsive">
      <!--begin::Table-->
      <table
        class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
      >
        <thead>
          <tr class="fw-bolder text-muted">
            <th class="min-w-150px" style="text-align: left !important">
              {{ $t("Name") }}
            </th>
            <th class="min-w-140px">{{ $t("Status") }}</th>
            <th class="min-w-120px">{{ $t("Destination") }}</th>
            <th class="min-w-120px">{{ $t("Days") }}</th>
            <th class="min-w-120px">{{ $t("Risk") }}</th>
            <th class="min-w-100px text-end"></th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="this.loading" style="position: relative; height: 50px">
            <div style="position: absolute; left: 50%">
              <div class="spinner-border" role="status">
                <span class="sr-only">{{ $t("Loading") }}...</span>
              </div>
            </div>
          </tr>

          <tr v-if="data.length == 0">
            <td style="text-align: left !important">{{ $t("None") }}.</td>
          </tr>

          <template v-for="(item, index) in data" :key="index">
            <tr>
              <td style="text-align: left !important">
                <router-link
                  :to="'/profile_employee/' + item.employee_details.id"
                  class="text-dark fw-bolder text-hover-primary fs-6"
                >
                  {{ item.employee_details.name }}
                </router-link>
                <!--<a href="#" class="text-dark fw-bolder text-hover-primary fs-6" >{{ item.name }}</a >-->
              </td>

              <td>
                {{ item.status }}
              </td>

              <td>
                <img   :src="getFlag(item.destination_country)" height="15" />
                 
                {{ item.destination_country }}
                <span class="text-muted fw-bold text-muted d-block fs-7">{{
                  item.destination_region
                }}</span>
              </td>

              <td>
                {{
                  Math.ceil(
                    (Date.parse(item.end_date) - Date.parse(item.start_date)) /
                      (1000 * 60 * 60 * 24)
                  )
                }}
              </td>
              <td class="text-dark fw-bolder fs-6">
                <div
                  v-if="item.verdict == 'GREEN'"
                  class="form-check form-check-custom form-check-solid form-check-success"
                  style="display: inline-flex"
                >
                  <input
                    class="form-check-input"
                    type="radio"
                    value=""
                    id="flexRadioChecked"
                    checked="checked"
                    readonly
                  />
                </div>

                <div
                  v-if="item.verdict == 'ORANGE'"
                  class="form-check form-check-custom form-check-solid form-check-warning"
                  style="display: inline-flex"
                >
                  <input
                    class="form-check-input"
                    type="radio"
                    value=""
                    id="flexRadioChecked"
                    checked="checked"
                    readonly
                  />
                </div>

                <div
                  v-if="item.verdict == 'RED'"
                  class="form-check form-check-custom form-check-solid form-check-danger"
                  style="display: inline-flex"
                >
                  <input
                    class="form-check-input"
                    type="radio"
                    value=""
                    id="flexRadioChecked"
                    checked="checked"
                    data-bs-toggle="modal"
                    data-bs-target="#kt_modal_1"
                    readonly
                  />
                  <div id="kt_modal_1" class="modal fade" tabindex="-1">
                    <div class="modal-dialog">
                      <div class="modal-content">
                        <div class="modal-header">
                          <h3 class="fow-bold">{{ $t("Risk") }}</h3>
                          <!--begin::Close-->
                          <div
                            aria-label="Close"
                            class="btn btn-icon btn-sm btn-active-light-primary ms-2"
                            data-bs-dismiss="modal"
                          >
                            <span class="svg-icon svg-icon-2x"></span>
                          </div>
                          <!--end::Close-->
                        </div>

                        <div class="modal-body">
                          <p class="fs-5">
                            {{ $t("txt49") }}
                            <router-link :to="'/approve_request/' + item.id">
                              <span data-bs-dismiss="modal">
                                {{ $t("here") }}
                              </span>
                            </router-link>
                          </p>
                        </div>

                        <div class="modal-footer">
                          <button
                            class="btn btn-light"
                            data-bs-dismiss="modal"
                            type="button"
                          >
                            {{ $t("Close") }}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </td>

              <!--<td>
                <span :class="`badge-light-${item.status.color}`" class="badge" >{{ item.status.label }}</span>
              </td>-->

              <td class="text-end flex-center">
                <!--<a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                  <span class="svg-icon svg-icon-3">
                    <inline-svg src="media/icons/duotune/general/gen019.svg" />
                  </span>
                </a>

                <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1" >
                  <span class="svg-icon svg-icon-3">
                    <inline-svg src="media/icons/duotune/art/art005.svg" />
                  </span>
                </a>

                <a href="#" class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm" >
                  <span class="svg-icon svg-icon-3">
                    <inline-svg src="media/icons/duotune/general/gen027.svg" />
                  </span>
                </a>-->
                <router-link
                  :to="'/approve_request/' + item.id"
                  class="btn btn-outline btn-outline-dashed btn-outline-primary btn-active-light-primary btn-sm"
                >
                  {{ $t("More") }}
                </router-link>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
      <!--end::Table-->
    </div>

    <!--end::Table container-->
  </div>
  <!--end::Body-->
</template>

<script lang="ts">
import { defineComponent } from "vue";


export default defineComponent({
  name: "RequestsTable",
  props: ["titlei18n", "data", "loading"],
  components: {},
  data() {
    return {
      currentTripRequestId: {},
      
    };
  },
  methods: {
     getFlag(str) {
      let str_resolve='';
      if(str.includes('(')){
        str_resolve = str.replace(/ *\([^)]*\) */g, " ").trim()
      }else if(str.includes(',')){
        str_resolve = str.split(',')[0]
      }else if(str.includes('People\'s')){
        str_resolve = str.split(' ')[0]+'s'
      }else{
        str_resolve = str
      }
      const country = str_resolve.toLowerCase().split(" ").join("-");
      const path = `/media/flags/${country}.svg`
      try{
        if( require(`../public/media/flags/${country}.svg`)){
          
          return path
        }
      }catch(e){
        console.log(e)
      }
      
      
    },
  },
});
</script>
