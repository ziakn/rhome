<template>
  <KTLoader v-if="loaderEnabled" :logo="loaderLogo" />

  <!-- begin:: Body -->
  <div class="page d-flex flex-row flex-column-fluid">
    <div class="mainpic-bg">
    </div>
    <div id="kt_wrapper" class="wrapper d-flex flex-column flex-row-fluid">
      <KTHeader :title="pageTitle" />

      <!-- begin:: Content Head -->
      <KTToolbar
        v-if="subheaderDisplay"
        :breadcrumbs="breadcrumbs"
        :title="pageTitle"
      />
      <!-- end:: Content Head -->

      <!-- begin:: Content -->
      <div
        id="kt_content"
        class="d-flex flex-column-fluid align-items-start"
        :class="{
          'container-fluid': contentWidthFluid,
          'container-xxl': !contentWidthFluid,
        }"
      >
        <!-- begin:: Content Body -->
        <div class="content flex-row-fluid">
          <router-view />
        </div>
        <!-- end:: Content Body -->
      </div>
      <!-- end:: Content -->
      <KTFooter />
    </div>
  </div>
  <!-- end:: Body -->
  <KTScrollTop />
</template>

<script lang="ts">
import { defineComponent, computed, onMounted, watch, nextTick } from "vue";
import { useStore } from "vuex";
import { useRoute, useRouter } from "vue-router";
import KTHeader from "@/Header.vue";
import KTFooter from "@/Footer.vue";
import HtmlClass from "@/core/services/LayoutService";
import KTToolbar from "@/Toolbar.vue";
import KTScrollTop from "@/layout/extras/ScrollTop.vue";
import KTLoader from "@/components/Loader.vue";
import { Actions } from "@/store/enums/StoreEnums";
import { MenuComponent } from "@/assets/ts/components";
import { reinitializeComponents } from "@/core/plugins/keenthemes";
import { removeModalBackdrop } from "@/core/helpers/dom";
import {
  loaderEnabled,
  contentWidthFluid,
  loaderLogo,
  subheaderDisplay,
} from "@/core/helpers/config";
import useUserService from "@/r_services/RService.js";

export default defineComponent({
  name: "Layout",
  components: {
    KTHeader,
    KTFooter,
    KTToolbar,
    KTScrollTop,
    KTLoader,
  },
  setup() {
    const store = useStore();
    const route = useRoute();
    const router = useRouter();

    // show page loading
    store.dispatch(Actions.ADD_BODY_CLASSNAME, "page-loading");

    // initialize html element classes
    HtmlClass.init();

    const pageTitle = computed(() => {
      return store.getters.pageTitle;
    });

    const breadcrumbs = computed(() => {
      return store.getters.pageBreadcrumbPath;
    });

    onMounted(() => {
      if (router.currentRoute.value.name != "about") {
        useUserService.getUserData().then(() => {
          //check if current user is authenticated
          if (!useUserService.isAuthenticated()) {
            router.push({ name: "sign-in" });
          }
        });
      }

      nextTick(() => {
        reinitializeComponents();
      });
      // Simulate the delay page loading
      setTimeout(() => {
        // Remove page loader after some time
        store.dispatch(Actions.REMOVE_BODY_CLASSNAME, "page-loading");
      }, 500);
    });

    watch(
      () => route.path,
      () => {
        MenuComponent.hideDropdowns(undefined);

        if (route.path != "/about") {
          useUserService.getUserData().then(() => {
            if (!useUserService.isAuthenticated()) {
              router.push({ name: "sign-in" });
            }
          });
        }

        removeModalBackdrop();
        nextTick(() => {
          reinitializeComponents();
        });
      }
    );

    return {
      loaderEnabled,
      contentWidthFluid,
      loaderLogo,
      subheaderDisplay,
      pageTitle,
      breadcrumbs,
    };
  },
});
</script>
<style scoped>
.mainpic-bg {
    position: absolute;
    top: 0;
    background-position: 0px 70%;
    background-image: url(../public/media/patterns/berge1.jpg);
    background-size: cover;
    height: 350px;
    width: 100%;
}
</style>
