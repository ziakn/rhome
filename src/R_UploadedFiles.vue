<template>
  <div class="table-responsive">
    <table
      class="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3"
    >
      <thead>
        <tr class="fw-bolder text-muted">
          <th class="min-w-80px">#</th>
          <th class="min-w-200px">{{$t("FileName")}}</th>
          <th class="min-w-120px">{{$t("Actions")}}</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(item, index) in (files as any)" :key="index">
          <tr>
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>
              <button
                @click.prevent="
                  downloadItem({
                    url: `https://dashboard.rhome.world/api/uploads/${item.name}`,
                    label: item.name,
                  })
                "
                class="btn btn-bg-light btn-active-color-primary btn-sm"
              >
                <span
                  class="bi bi-arrow-down-square-fill"
                  style="size: 30px"
                ></span>
              </button>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import useUserService from "@/r_services/RService.js";
import axios from "axios";
import Swal from "sweetalert2/dist/sweetalert2.min.js";

export default defineComponent({
  name: "Uploaded Files",
  props: {
    tripid: Number,
    onLoad: Number,
  },
  created() {
    // this.onLoad();
    // this.files = this.onload;
  },
  watch: {
    onLoad(value) {
      this.onLoading();
    },
  },
  mounted() {
    this.onLoading();
  },
  data: () => ({
    files: [],
  }),
  methods: {
    onLoading() {
      useUserService.getAllFiles(this.tripid).then((data) => {
        this.files = data?.map((item, index) => {
          return {
            ...item,
            id: index + 1,
            name: item.file_url.split("/")[1],
          };
        });
      });
    },
    async downloadItem({ url, label }) {
      const response = await axios.get(url, { responseType: "blob" });
      const blob = new Blob([response.data], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = label;
      link.click();
      URL.revokeObjectURL(link.href);
    },
  },
});
</script>
