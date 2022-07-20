<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-10 my-10">

        <div class="accordion accordion-icon-toggle" id="kt_accordion">
          <div class="accordion-item" >
            <h2 class="accordion-header" id="header_trip_information">
              <button
                class="accordion-button fs-4 fw-bold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#body_trip_information"
                aria-expanded="true"
                aria-controls="body_trip_information"
              >
                {{$t("TripInformation")}}
              </button>
            </h2>
            <div
              id="body_trip_information"
              class="accordion-collapse collapse show"
              aria-labelledby="header_trip_information"
            >
              <div class="accordion-body">
                <!--begin::Body-->
                <div class="card-body py-3">
                  <!--begin::Table container-->
                  <div class="table-responsive">
                    <!--begin::Table-->
                    <table
                      class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                    >
                      <!--begin::Table head-->
                      <thead>
                        <tr class="fw-bolder text-muted">
                          <th class="min-w-150px">{{$t("Name")}}</th>
                          <th class="min-w-140px">{{$t("Status")}}</th>
                          <th class="min-w-120px">{{$t("Destination")}}</th>
                          <th class="min-w-120px">{{$t("Days")}}</th>
                          <th class="min-w-120px">{{$t("Risk")}}</th>
                        </tr>
                      </thead>
                      <!--end::Table head-->

                      <!--begin::Table body-->
                      <tbody>
                        <template v-for="(item, index) in this.tableData1" :key="index">
                          <tr>
                            <td>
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
                              {{ item.destination_country }}
                              <span
                                class="text-muted fw-bold text-muted d-block fs-7"
                              >{{ item.destination_region }}</span>
                            </td>

                            <td>
                              {{
                                Math.ceil(
                                    (Date.parse(item.end_date) -
                                        Date.parse(item.start_date)) /
                                    (1000 * 60 * 60 * 24)
                                )
                              }}
                            </td>

                            <td class="text-dark fw-bolder fs-6">
                              <Ampel :verdict="item.verdict" />
                            </td>
                          </tr>
                        </template>
                      </tbody>
                      <!--end::Table body-->
                    </table>
                    <!--end::Table-->
                  </div>
                  <!--end::Table container-->
                </div>
                <!--begin::Body-->
                <div class="d-flex flex-row px-8">
                  <div class="d-flex flex-column" style="width: 460px">
                    <div class="w-450px negative-margin">
                      <Map ref="map" :arrowsBetweenCountries=true :strokeWidth='0.8' :stroke="'#000'" />
                    </div>
                  </div>
                  <div class="d-flex flex-column w-450px">
                    <p>{{$t("txt08")}}
                        <span class="d-inline-block position-relative">
                            <span class="d-inline-block">{{ residency }}</span>
                            <span class="d-inline-block position-absolute h-3px bottom-0 end-0 start-0 bg-primary translate rounded"></span>
                        </span>
                        {{$t("towards")}}
                        <span class="d-inline-block position-relative">
                            <span class="d-inline-block">{{ this.destination_country }}</span>
                            <span class="d-inline-block position-absolute h-3px bottom-0 end-0 start-0 bg-primary translate rounded"></span>
                        </span>
                    .</p>
                    <p>
                      <b>{{$t("Destination")}}</b>: {{ this.destination_region }},
                      {{ this.destination_country }} {{$t("from")}} {{ this.start_date }} {{$t("to")}}
                      {{ this.end_date }}.
                    </p>
                    <p><b>{{$t("AmountOfDays")}}</b>: {{ this.diffDays }}</p>
                    <p><b>{{$t("TimeDifferenceToHQ")}}</b>: {{ this.tz_diff }} {{$t("hours")}}</p>
                    <p><b>EU</b>: {{ this.is_eu }}</p>
                    <p><b>{{$t("lineManager")}}?</b> {{ this.manager_check }}</p>
                    <p v-if="`${(this.manager_check)}` == 'yes'"><b>{{$t("managerEmail")}}</b>: {{ this.manager_email }}</p>

                    <div id="kt_docs_vistimeline_basic"></div>
                    <br /><br />

                    <div v-if="this.table_infos.length > 0" class="px-0">
                      <p style="position:relative" class="mt-4 mb-1">
                        <b>{{$t("txt09")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_infos"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item }}</td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->
                    </div>

                  </div>
                </div>

                <div class="separator my-10"></div>

                <div class="d-flex flex-row px-8 mb-10" style="justify-content: space-around;">
                  <v-calendar ref="calendar" 
                    :rows="rows_number"
                    :columns=4 :attributes="calendarAttrs">
                    <!--:from-date="new Date(this.start_date.add(-30).days();)" -->
                    <template v-slot:footer>
                      <div class="bg-gray-100 text-center p-2 border-t rounded-b-lg">
                        <button class="btn btn-primary text-white font-medium px-2 py-1 rounded hover:bg-blue-600"
                          @click="resize">
                          {{ $t("Resize") }}
                        </button>
                      </div>
                    </template>
                  </v-calendar>
                </div>
              </div>
            </div>
          </div>
          <!-- According section to show the files -->
          <div class="accordion-item" >
            <h2 class="accordion-header" id="header_uploaded_files">
              <button
                class="accordion-button fs-4 fw-bold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#body_uploaded_files"
                aria-expanded="true"
                aria-controls="body_uploaded_files"
              >
                {{ $t("UploadedFiles") }}
              </button>
            </h2>
            <div
              id="body_uploaded_files"
              class="accordion-collapse collapse show"
              aria-labelledby="header_uploaded_files"
            >
              <div class="accordion-body">
                <!--begin::Body-->
                <div class="card-body py-3">
                  <R_UploadedFiles :tripid="this.id_" :onLoad="this.files"/>
                </div>
              </div>
            </div>

          </div>
          <!-- end of accordion item -->
          <div class="accordion-item">
            <h2 class="accordion-header" id="header_assessment">
              <button
                class="accordion-button fs-4 fw-bold"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#body_assessment"
                aria-expanded="true"
                aria-controls="body_assessment"
              >
                {{$t("Assessment")}}
              </button>
            </h2>
            <div
              id="body_assessment"
              class="accordion-collapse collapse show"
              aria-labelledby="header_assessment"
            >
              <div class="accordion-body">
                <div class="d-flex flex-row px-8">
                  <div class="d-flex flex-column w-450px">
                      <p style="position:relative" class="mt-6" >
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel
                              :verdict="overallAmple(this.table_internal_policy)" :small="1"
                            />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-content="In this section rhome checks, if the requested trip is in line with internal policy of you as an employer. In case you haven't entered any specific rules, these sections’ assessments will stay grey. If you want to enter specific general rules in retrospect please visit your company profile."
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">{{$t("InternalPolicy")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_internal_policy"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                      <p style="position:relative" class="mt-6">
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel
                              :verdict="overallAmple(this.table_corporate_tax_pe)" :small="1"
                            />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-content="In this section rhome checks, if the requested trip could potentially lead to a risk regarding corporate tax regulations. This includes a check for permanent establishment risk per country, per request and in a company-wide view. "
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">{{$t("txt11")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_corporate_tax_pe"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                      <p style="position:relative" class="mt-6">
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel
                              :verdict="overallAmple(this.table_social_security)" :small="1"
                            />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                data-bs-content="This section verifies that the destination fulfills rules in the context of social security. For instance, having been in the destination (or a different) country in the last 12 months for a certain time period is a potential risk that needs to be reviewed. Having a cross-border commute also needs to be checked in terms of social security rules that may apply."
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">{{$t("SocialSecurity")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_social_security"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                      <p style="position:relative" class="mt-6">
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel
                              :verdict="overallAmple(this.table_data_security)" :small="1"
                            />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-content="In this section rhome checks whether the requested trip could potentially lead to a risk regarding Data Security."
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">{{$t("DataSecurity")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_data_security"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                      <p style="position:relative" class="mt-6">
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel
                              :verdict="overallAmple(this.table_immigration_law)" :small="1"
                            />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-content="In this section rhome checks whether the requested trip could potentially lead to a risk regarding Immigration Law.  "
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">{{$t("ImmigrationLaw")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_immigration_law"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                      <p style="position:relative" class="mt-6">
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel
                              :verdict="overallAmple(this.table_employment_law)" :small="1"
                            />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-content="In this section rhome checks whether the requested trip could potentially lead to a risk regarding Employment Law.  "
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">{{$t("EmploymentLaw")}}</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_employment_law"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                      <p style="position:relative" class="mt-6">
                          <span
                            style="
                              position: absolute;
                              left: 0px;
                              top: -0px;
                              cursor: pointer;
                            "
                          >
                            <Ampel :verdict="overallAmple(this.table_iso27001)" :small="1" />
                          </span>
                          <span style="position:absolute;right:0px;top:-0px;cursor:pointer">
                              <a class=""
                                data-bs-toggle="popover" data-bs-custom-class="popover-dark" data-bs-placement="right"
                                tabindex="0"
                                data-bs-trigger="focus"
                                title="More on the assessment"
                                data-bs-content="In this section rhome checks, if the requested trip could potentially lead to a risk regarding your ISO 27-001 certification."
                              >
                                {{$t("More")}}
                              </a>
                          </span>
                          <b style="margin-left: 20px;">ISO 27-001</b>
                      </p>
                      <!--begin::Table container-->
                      <div class="table-responsive">
                        <!--begin::Table-->
                        <table
                          class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
                        >
                          <!--begin::Table body-->
                          <tbody>
                            <template
                              v-for="(item, index) in this.table_iso27001"
                              :key="index"
                            >
                              <tr>
                                <td>{{ item.key }}</td>
                                <td class="justify-end" style="border: none!important;">
                                  <Ampel :verdict="item.value" />
                                </td>
                              </tr>
                            </template>
                          </tbody>
                          <!--end::Table body-->
                        </table>
                        <!--end::Table-->
                      </div>
                      <!--end::Table container-->

                    </div>
                    <div class="d-flex flex-column flex-row-fluid" >
                      <!-- start of trip modal -->
                      <div class="modal fade" tabindex="-1" id="cstatuspopup">
                        <div class="modal-dialog">
                          <div class="modal-content">
                            <div class="modal-header">
                              <div class="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal" aria-label="Close">
                                <span class="svg-icon svg-icon-2x"></span>
                              </div>
                            </div>
                            <div class="modal-body"><h4 class="text-center">{{$t("txt12")}}</h4><b>{{$t("Issue")}}</b>: {{ (curr_todo[0]||{})['reason'] }}<br><b>{{$t("Action")}}</b>: {{ (curr_todo[1]||[0, 0])[1] }}.<br><br> {{ (curr_todo[0]||{})['extra'] }} </div>
                            <div class="modal-footer">
                              <button type="button" class="btn btn-light" data-bs-dismiss="modal">{{$t("Close")}}</button>
                              <button type="button" class="btn btn-success" data-bs-dismiss="modal"
                                      @click="setCStatus(curr_todo[0], curr_todo[1])">{{$t("Yes")}}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <!-- end of trip modal -->

                      <!-- start of set status modal -->
                      <div class="modal fade" tabindex="-1" id="setstatuspopup">
                        <div class="modal-dialog">
                          <div class="modal-content">
                            <div class="modal-header">
                              <div class="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal" aria-label="Close">
                                <span class="svg-icon svg-icon-2x"></span>
                              </div>
                            </div>
                            <div class="modal-body"><h4 class="text-center">{{$t("txt13")}}</h4> {{$t("txt13_1")}}: {{setStatusValue}} </div>
                            <div class="modal-footer">
                              <button type="button" class="btn btn-light" data-bs-dismiss="modal" @click="close()">{{$t("Close")}}</button>
                              <button type="button" class="btn btn-success" data-bs-dismiss="modal"
                                      @click="triggerSetStatus">{{$t("Yes")}}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <!-- end of set status modal -->

                      <div class="px-10 mt-5" style="padding-left: 50px!important;">
      
                        <!-- v-if = this.risks['4.1']["type"]-->
                        <div class="mb-2" v-for="(item, index) in this.todos" :key="index">
                          <div class="d-flex align-items-center border">
                            <span class="bullet bullet-vertical h-40px" :class="item.status == 'done' ? `bg-success` : `bg-secondary`"></span>
      
                            <div class="form-check form-check-custom form-check-solid mx-5" :class="`form-check-success`">
                              <input class="form-check-input checkbox" type="checkbox" value="" style="opacity:1" disabled checked v-if="item.status == 'done'" />
                              <input class="form-check-input checkbox" type="checkbox" value="" style="opacity:1" disabled v-else />
                            </div>
      
                            <div class="flex-grow-1" style="text-align: left;">
                              <span class="text-gray-800 fw-bolder fs-6">{{ item['reason'] }}</span>
                              <span v-if="item.status == 'done'" class="text-black-800 fw-bolder fs-6"><i class="mx-2 bi bi-arrow-right"></i>{{$t("Resolved")}}</span>
                            </div>
                          </div>

                          <div v-if="item.status != 'done'" class="d-flex" >
                            <div class="mb-10" v-for="(action, idx) in item['actions']" :key="idx" >
                              <!--<button v-if="action[0] == 'request_employee'" type="button" class="btn btn-light-primary shadow mx-2 mb-5 mt-5">
                              -->
                              <span 
                                  v-if="item.status == action[0]" type="button"
                                  style="-webkit-appearance: auto; display: inline-block;"
                                  data-bs-toggle="tooltip" data-bs-placement="top" :title="$t('alreadymade')">
                                  <button
                                          class="btn btn-light-primary shadow mx-2 mb-5 mt-5"
                                          @click="curr_todo = [item, action]"
                                          disabled>
                                      {{ action[1] }}
                                  </button>
                                  
                              </span>
                              <button v-else type="button" class="btn btn-light-primary shadow mx-2 mb-5 mt-5" @click="curr_todo = [item, action]"
                                  data-bs-toggle="modal" data-bs-target="#cstatuspopup">
                                {{ action[1] }}
                              </button>
                              <R_FileUpload v-if="action[0] == 'request_a1'" :tripid="this.id_" @hello="hello"/>
                            </div>
                          </div>
                          <div v-else class="mb-15"></div>
                        </div>
      
                        <!--<div class="">
      
                          <p><b>A1 Certificate / A1 Bescheinigung</b></p>
                          <button
                            type="button"
                            class="btn btn-primary btn-success shadow mx-2 mb-5"
                            @click="requesta1"
                            :disabled="a1status == 'Request'"
                          >
                            Request A1 certificate
                          </button>
                              <br>
                          <span v-if="a1status == 'Request'">Certificate was requested.</span>
                          <span v-if="a1status == 'Done'">Certificate was sent - done.</span>
      
                        </div>-->

                      </div>
                    </div>
                  </div>
                  <div class="separator my-10"></div>
                  <div class="d-flex flex-row px-8 flex-center flex-wrap">
                    <p class="lead">
                      {{$t("Verdict")}}.<br />
                      <span v-if="verdict == 'RED'"
                        >{{$t("txt14")}}
                      </span>
                      <span v-if="verdict == 'ORANGE'"
                        >{{$t("txt15")}}
                      </span>
                      <span v-if="verdict == 'GREEN'"
                        >{{$t("txt16")}}
                      </span>
                    </p>
                    <div class="flex-break"></div>
                    <Ampel :verdict="verdict" :large="true" />
                    <div class="flex-break"></div>
                    <button
                      type="button"
                      class="btn btn-primary btn-success shadow mx-2 my-5"
                      data-bs-toggle="modal" data-bs-target="#setstatuspopup"
                      @click="setStatusValue='Approved'"                      
                    >
                      {{$t("Approve")}}
                    </button>
                    <button
                      type="button"
                      class="btn btn-primary btn-success shadow mx-2 my-5"
                      data-bs-toggle="modal" data-bs-target="#setstatuspopup"
                      @click="setStatusValue='Consultation'"
                    >
                      {{$t("ConsultRhomeExperts")}}
                    </button>
                    <button
                      type="button"
                      class="btn btn-primary btn-danger shadow mx-2 my-5"
                      data-bs-toggle="modal" data-bs-target="#setstatuspopup"
                      @click="setStatusValue='Reject'"
                    >
                      {{$t("Reject")}}
                    </button>
                  </div>

                  <div class="alert alert-dismissible bg-light-primary border border-primary border-dashed d-flex flex-column flex-sm-row w-100 p-5 mt-10">
                      <span class="svg-icon svg-icon-2hx svg-icon-primary me-4 mb-5 mb-sm-0">
                          <inline-svg src="media/icons/duotune/general/gen048.svg" />
                      </span>
                      <div class="d-flex flex-column pe-0 pe-sm-10">
                          <h5 class="mb-1">{{$t("IMPORTANTNOTICE")}}</h5>
                          <span>
                              {{$t("txt17")}}
                          </span>
                      </div>
                      <button type="button" class="position-absolute position-sm-relative m-2 m-sm-0 top-0 end-0 btn btn-icon ms-sm-auto" data-bs-dismiss="alert">
                          <i class="bi bi-x fs-1 text-primary"></i>
                      </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="w-lg-500px"></div>
        <!-- w-large -->
    </div>
  </div>
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { useRouter } from "vue-router";
import useUserService from "@/r_services/RService.js";
import Swal from "sweetalert2/dist/sweetalert2.min.js";
import Ampel from "@/Ampel.vue";
import * as bootstrap from "bootstrap";
import Map from "@/Map.vue";
import 'v-calendar/dist/style.css';
import i18n from "@/locales/i18n";
import { useI18n } from "vue-i18n/index";
// import $ from 'jquery';
import R_FileUpload from "@/R_FileUpload.vue"
import R_UploadedFiles from "@/R_UploadedFiles.vue"


export default defineComponent({
  name: "approve_request",
  data() {
    return {
      rows_number: 1,
      curr_todo: [null, null],
      cal_start_date: null,
      calendarAttrs: [
        {
          highlight: {
            start: { fillMode: 'outline' },
            base: { fillMode: 'light' },
            end: { fillMode: 'outline' },
          },
          dates: { start: new Date(2022, 7, 14), end: new Date(2022, 7, 18) },
        },
      ],
      files: 0,
      verdict: "",
      a1status: "",
      infos: [],
      todos: [],
      risks: {},
      tz_diff: "",
      is_eu: "",
      tableData1: [],
      router: {},
      diffDays: 0,
      nationality: [],
      company_country: "",
      destination_country: "",
      destination_region: "",
      selectClientMeetings: "No",
      selectPlaceTasksPerformance: "No",
      selectCrossBorderCommute: "No",
      selectDestinationBefore: "No",
      selectOtherCountry: "No",
      startDate: null,
      endDate: null,
      table_infos: [],
      manager_check: "",
      manager_email: "",
      table_internal_policy: [
        { "key": "-", "value": "-" }
      ],
      table_corporate_tax_pe: [
        { "key": "-", "value": "-" }
      ],
      table_social_security: [
        { "key": "-", "value": "-" }
      ],
      table_data_security: [
        { "key": "-", "value": "-" }
      ],
      table_immigration_law: [
        { "key": "-", "value": "-" }
      ],
      table_employment_law: [
        { "key": "-", "value": "-" }
      ],
      table_iso27001: [
        { "key": "-", "value": "-" }
      ],
      header: [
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
      setStatusValue:'',
    }
    
  },
  props: {
    id_: {
      default: -1,
    },
  },
  components: {
    Map,
    Ampel,
    R_FileUpload,
    R_UploadedFiles
  },
  created() {
    this.router = useRouter();
  },
  mounted() {
    setCurrentPageBreadcrumbs(this.id_, [{title:"TripRequests", path:'/list_requests'}]);

    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Popover(tooltipTriggerEl, {trigger: "focus"})
    });

    this.load();
  },
  methods: {
    resize() {
      //resize button
      if (this.rows_number == 2) {this.rows_number = 1;}
      else {this.rows_number = 2;}
    },
    overallAmple(arr) {
      const setAmp = new Set(arr.map((item) => item.value));
      if (setAmp.has("RED")) {
        return "RED";
      } else if (setAmp.has("ORANGE")) {
        return "ORANGE";
      } else if (setAmp.has("GREEN")) {
        return "GREEN";
      } else {
        return "UNKNOWN";
      }
    },
    lang() {
      return localStorage.getItem("lang");
    },
    onLoad() {
      this.files += 1;
    },
    hello(){
      this.onLoad()
    },
    load() {
      useUserService.getRequest(this.id_).then((data) => {
        //console.log(i18n.translate("Status"));
        console.log(data);
        this.residency = data["employee_details"]["residency"];
        this.company_country = data["company_details"]["country"];
        this.destination_country = data["destination_country"];
        this.destination_region = data["destination_region"];
        this.selectClientMeetings = data["client_meetings"];
        this.selectPlaceTasksPerformance = data["place_tasks_performance"];
        this.selectCrossBorderCommute = data["cross_border_commute"];
        this.selectDestinationBefore = data["destination_before"];
        this.selectOtherCountry = data["other_country"];
        this.risks = data["risks"];
        this.todos = data["todos"];
        this.tz_diff = data["tz_diff"];
        this.a1status = data["a1status"];
        this.manager_check = data["manager_check"]
        this.manager_email = data["manager_email"]
        this.is_eu = "No";
        if (data["is_eu"]) {
          this.is_eu = "Yes"
        }
        this.verdict = data["verdict"];
        this.infos = data["infos"];

        this.$refs.map.load([this.destination_country, this.company_country], "");

        this.tableData1 = [data];
        this.table_infos.length = 0;
        this.table_infos.push.apply(this.table_infos, this.infos);

        this.table_internal_policy.length = 0;
        this.table_internal_policy.push.apply(this.table_internal_policy, [
          { "key": this.risks['4.1']["reason"] || "Number of days requested in line with company policy.", "value": this.risks['4.1']["type"] },
          { "key": this.risks['4.2.1']["reason"] || "No No-Go country requested according to company policy", "value": this.risks['4.2.1']["type"] },
          { "key": this.risks['4.2.2']["reason"] || "Timezone in line with company policy.", "value": this.risks['4.2.2']["type"] },
          { "key": this.risks['2.4']["reason"] || "Return-to office time in line with company policy", "value": this.risks['2.4']["type"] },
          { "key": "According to employee, the trip request was first checked with line manager", "value": "UNKNOWN" },
        ]);

        this.table_corporate_tax_pe.length = 0;
        this.table_corporate_tax_pe.push.apply(this.table_corporate_tax_pe, [
          { "key": this.risks['3.4']["reason"] || "Employee has no signatory rights (according to employee).", "value": this.risks['3.4']["type"] },
          { "key": this.risks['3.5']["reason"] || "Employee has no leadership role.", "value": this.risks['3.5']["type"] },
          { "key": this.risks['3.6']["reason"] || "Employee has no sales role.", "value": this.risks['3.6']["type"] },
          { "key": this.risks['4.3']["reason"] || "There are no client meetings in the destination country.", "value": this.risks['4.3']["type"] },

          { "key": this.risks['4.1.1']["reason"] || "Overall days spent in this country doesn’t exceed critical threshold.", "value": this.risks['4.1.1']["type"] },
          { "key": this.risks['4.4']["reason"] || "The place of task stays within residence country.", "value": this.risks['4.4']["type"] },
          { "key": this.risks['4.5']["reason"] || "This is not a cross-border commute.", "value": this.risks['4.5']["type"] },
          { "key": "The overall number of employees travelling to the destination country does not exceed critical threshold of 5% of total workforce.", "value": "UNKNOWN" },
          { "key": "Employee does not hold a critical role.", "value": "UNKNOWN" },

          // { "key": this.risks['4.2']["reason"] || "The destination country is in the EU/in our database.", "value": this.risks['4.2']["type"] },
        ]);

        this.table_social_security.length = 0;
        this.table_social_security.push.apply(this.table_social_security, [
          { "key": this.risks['4.6']["reason"] || "Previous visits to destination country in last 12 months do not exceed threshold.", "value": this.risks['4.6']["type"] },
          { "key": this.risks['4.7']["reason"] || "Previous visits to other countries in the last 12 months do not exceed threshold.", "value": this.risks['4.7']["type"] },
          // { "key": "Citizenship is not critical for a Visa application.", "value": "UNKNOWN" },
        ]);

        this.table_data_security.length = 0;
        this.table_data_security.push.apply(this.table_data_security, [
          { "key": this.risks['5.0']["reason"] ||"The destination country is in the EU and therefore GDPR regulations are valid.", "value": this.risks['5.0']["type"] },
        ]);

        this.table_immigration_law.length = 0;
        this.table_immigration_law.push.apply(this.table_immigration_law, [
          { "key": this.risks['3.2']["reason"] || "Employee does not have multiple citizenships.", "value": this.risks['3.2']["type"] },
          { "key": "There is no special visa required for this trip.", "value": "UNKNOWN" },
        ]);

        this.table_employment_law.length = 0;
        this.table_employment_law.push.apply(this.table_employment_law, [
          { "key": "There are no specific tasks due in regards to employment law in the destination country.", "value": "UNKNOWN" },
        ]);

        this.table_iso27001.length = 0;
        this.table_iso27001.push.apply(this.table_iso27001, [
          { "key": this.risks['6.0']["reason"] || "You do not have a ISO 27-001 certification and thus there is no risk.", "value": this.risks['6.0']["type"] },
        ]);

        var items = [
          { id: 1, content: "", start: data["start_date"], end: data["end_date"], type: "background" },
          { id: 2, content: this.destination_country, start: data["end_date"], type: "point" },
        ];
        var startOffset = new Date(data["start_date"]);
        var endOffset = new Date(data["end_date"]);
        startOffset.setDate(startOffset.getDate() - 30);
        endOffset.setDate(endOffset.getDate() + 30);
        // var container = document.getElementById("kt_docs_vistimeline_basic");
        // var timeline = new Timeline(container, items, {
        //   "start": startOffset,
        //   "end": endOffset,
        //   "showWeekScale": true,
        //   // "timeAxis": {"scale": "week"}
        // });

        this.start_date = data["start_date"];
        this.end_date = data["end_date"];

        this.calendarAttrs[0]["dates"]["start"] = new Date(data["start_date"]);
        this.calendarAttrs[0]["dates"]["end"] = new Date(data["end_date"]);
        // this.$refs.calendar.move(new Date(this.start_date)).then((data) => console.log("!!!!!!!", data));
        // this.$refs.calendar.move(this.start_date).then((data) => console.log("!!!!!", data));

        var end = Date.parse(data["end_date"]);
        var start = Date.parse(data["start_date"]);
        const diffTime = Math.abs(end - start);
        this.diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        // // this.$refs.calendar.move(this.diffDays / 30 - 1).then((data) => console.log("!!!!!", data));
        // Console.log("fffffffffffffffffffffffffFF");
        // Console.log(this.$refs.calendar);
        // This.$refs.calendar.move(1).then(() => {
        //   this.calendarAttrs[0]["dates"]["start"] = new Date(data["start_date"]);
        //   this.calendarAttrs[0]["dates"]["end"] = new Date(data["end_date"]);
        //   console.log(this.$refs.calendar.attributes);
        // });
      });
    },
    submit() {
      var that = this;
      useUserService.updateTrip({
        "id": this.id_,
        "start_date": this.startDate,
        "end_date": this.endDate,
        "duration": this.diffDays,
        "destination_country": this.destination_country,
        "destination_region": this.destination_region,
        "client_meetings": this.selectClientMeetings,
        "place_tasks_performance": this.selectPlaceTasksPerformance,
        "cross_border_commute": this.selectCrossBorderCommute,
        "destination_before": this.selectDestinationBefore,
        "other_country": this.selectOtherCountry
      }).then((data) => {
        console.log(data);
        if ("error" in data) {
          Swal.fire({
            text: "Could not save trip: " + data["error"],
            icon: "error",
            buttonsStyling: false,
            confirmButtonText: "Ok.",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          });
        } else {
          Swal.fire({
            text: "Successfully updated trip!",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            customClass: {
              confirmButton: "btn fw-bold btn-light-primary",
            },
          }).then(function () {
            that.router.push({ name: "dashboard" });
          });
        }
      });
    },
    back() {
      this.router.push({ name: "dashboard" });
    },
    setStatus(status_) {
      var that = this;
      useUserService.updateRequestStatus({ "status": status_, "id": this.id_ }).then((data) => {
        Swal.fire({
          text: "Successfully updated request status!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-primary",
          },
        }).then(function () {
          that.router.push({ name: "dashboard_employer_list_requests" });
        });
      });
    },
    setCStatus(item, action) {
      var that = this;
      useUserService.updateCStatus({
        "status_type": item["status_type"],
        "status": action[0],
        "id": this.id_
      }).then((data) => {
        Swal.fire({
          text: "Successfully updated task status! Action: " + action[1],
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-primary",
          },
        }).then(function () {
          that.load();
        });
      });
    },
    triggerSetStatus()
    {
      if(this.setStatusValue == "Approved")
      {
        this.approve();
      }
      if(this.setStatusValue == "Reject")
      {
        this.reject();
      }
      if(this.setStatusValue == "Consultation")
      {
        this.consult();
      }
    },
    approve() {
      this.setStatus("Approved");
    },
    reject() {
      this.setStatus("Reject");
    },
    consult() {
      this.setStatus("Consultation");
    },
    requesta1() {
      this.a1status = "Request";

      var that = this;
      useUserService.updateA1Status({ "status": "Request", "id": this.id_ }).then((data) => {
        Swal.fire({
          text: "Successfully updated A1 status. We will be getting back to you shortly.",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          customClass: {
            confirmButton: "btn fw-bold btn-light-primary",
          },
        }).then(function () {
          // that.router.push({ name: "dashboard_employer_list_requests" });
          // that.a1status = "Request";
        });
      });
    },
  },
  setup() {
    const { t } = useI18n();
  },
});
</script>
<style>
.r_table {
  display: flex;
  align-items: center;
}
.r_table .form-check {
  margin-left: 5px;
}
.text-end {
  display: flex;
}
.justify-end {
  display: flex;
  justify-content: flex-end;
}
.flex-break {
  flex-basis: 100%;
  height: 0;
}
.negative-margin {
    margin: -30px;
}
</style>
