<template>
  <div class="card">

    <div class="card-body p-0">

      <div class="card-px text-center py-20 my-10 flex-center">
        <!--        begin::Header-->
        <div v-if="this.isEmployer" class="card-header border-0 flex-column">
          <h1 style="color:black;">{{$t("Calendar")}}</h1>

        </div>
        <!--end::Header-->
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

                <th class="min-w-150px" style="text-align: left!important;">{{$t("Name")}}</th>
                <th class="min-w-140px">{{$t("Email")}}</th>
                <th class="min-w-120px">{{$t("Nationality")}}</th>
                <th class="min-w-120px">{{$t("Residency")}}</th>
                <th class="min-w-120px">{{$t("Role")}}</th>

              </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>
              <template v-for="(item, index) in this.tableData1" :key="index">
                <tr>
                  <td class="text-left" style="text-align: left!important;">
                    <router-link :to="'/profile_employee/' + item.id"
                                 v-bind:style="{color: (this.colors[index] ? this.colors[index] : this.colors[index-10]) + '!important'}"
                                 class="text-dark fw-bolder text-hover-primary fs-6">
                      {{ item.name }}
                    </router-link>
                  </td>

                  <td>
                    {{ item.email }}
                  </td>

                  <td>
                    <span
                      v-for="tag in JSON.parse(item.nationality)"
                      :key="tag"
                      class="badge badge-primary badge-lg mx-1 my-1"
                    >{{ tag }}</span
                    >
                  </td>

                  <td>
                    {{ item.residency }}
                  </td>


                  <td class="text-dark fw-bolder fs-6">
                    {{ item.role }}
                    <!--{{ item.total }}-->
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
        <div class="card-body py-3">
          <v-calendar ref="calendar" :rows=3 :columns=4 :attributes="calendarAttrs"/>

        </div>
      </div>
    </div>
  </div>

</template>

<script>
  import {defineComponent, onMounted} from "vue";
  import {setCurrentPageBreadcrumbs} from "@/core/helpers/breadcrumb";
  import {getIllustrationsPath} from "@/core/helpers/assets";
  import 'v-calendar/dist/style.css';
  import * as bootstrap from "bootstrap";
  import useUserService from "@/r_services/RService.js";

  export default defineComponent({
    name: "calendar",
    data() {
      return {
        isEmployer: false,
        calendarAttrs: [],
        colors: ['yellow', 'red', 'blue', 'green', "orange", "purple", "pink", "gray", "teal", "indigo"],
        countries: [],
        userColor: [],
        tableData1: [
          {
            "id": "",
            "name": "-",
            "email": "-",
            "residency": "-",
            "nationality": "[]",
            "role": "-",
          }
        ],
      }
    },
    async mounted() {
      useUserService.getUserData().then((data) => {
        this.isEmployer = data["type"] === "company";
      });
      useUserService.getAllEmployees().then((data) => {
        this.tableData1 = data;
        for (let i in data) {
          this.userColor[i] = {
            ["id"]: data[i]["id"],
            ["color"]: (this.colors[i] ? this.colors[i] : this.colors[i - 10]),
          };
        }
        data.forEach((employee) => {
          this.countries.push(employee["residency"]);
        });
      });
      useUserService.getAllTrips().then((data) => {
        for (let i in data) {
          this.calendarAttrs[i] = {
            ["highlight"]: {
              start: {color: "", fillMode: 'outline'},
              base: {color: "", fillMode: 'light'},
              end: {color: "", fillMode: 'outline'}
            },
            ["id"]: data[i]["user_id"],
          };
          this.calendarAttrs[i]["dates"] = {
            ["start"]: new Date(data[i]["start_date"]),
            ["end"]: new Date(data[i]["end_date"])
          };
        }
        this.calendarAttrs.filter(o1 => {
          this.userColor.some(o2 => {
            if (o1.id == o2.id) {
              o1.highlight.start.color = o2.color;
              o1.highlight.base.color = o2.color;
              o1.highlight.end.color = o2.color;
            }
          })
        })
      });
    },
    setup() {
      onMounted(() => {
        setCurrentPageBreadcrumbs("Calendar", []);
      });

      return {
        getIllustrationsPath,
      };
    },
  });
</script>
