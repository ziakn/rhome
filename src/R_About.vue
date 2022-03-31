<template>
  <div class="card">
    <div class="card-body p-0">
      <div class="card-px py-20 my-10">
        <h2 class="fs-2x text-center fw-bolder mb-10">About Us!</h2>

        <p class="text-gray-400 text-justify fs-5 fw-bold mb-1 px-20">
          <span
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae
            congue eu consequat ac felis donec et. Magna ac placerat vestibulum
            lectus mauris ultrices eros in. Volutpat maecenas volutpat blandit
            aliquam etiam. Eros donec ac odio tempor orci dapibus ultrices in
            iaculis. Condimentum lacinia quis vel eros donec ac. Quis imperdiet
            massa tincidunt nunc pulvinar sapien. In mollis nunc sed id semper
            risus in hendrerit. Pellentesque eu tincidunt tortor aliquam nulla
            facilisi cras fermentum odio. Condimentum mattis pellentesque id
            nibh tortor id aliquet lectus. Felis eget velit aliquet sagittis id
            consectetur. Nunc sed id semper risus in hendrerit gravida rutrum
            quisque. Maecenas accumsan lacus vel facilisis volutpat est velit
            egestas. Massa eget egestas purus viverra accumsan in nisl nisi.
            Auctor augue mauris augue neque gravida in. Egestas tellus rutrum
            tellus pellentesque. Consequat nisl vel pretium lectus. Sagittis id
            consectetur purus ut faucibus pulvinar elementum integer enim.
            Tortor vitae purus faucibus ornare suspendisse sed nisi. Integer
            enim neque volutpat ac tincidunt vitae semper. Est placerat in
            egestas erat imperdiet sed euismod nisi. Nulla porttitor massa id
            neque aliquam vestibulum morbi. Nunc consequat interdum varius sit
            amet mattis vulputate enim nulla. Ornare arcu odio ut sem nulla. Non
            curabitur gravida arcu ac. Erat pellentesque adipiscing commodo elit
            at. Sit amet luctus venenatis lectus. Justo nec ultrices dui sapien
            eget mi proin sed libero. Ipsum dolor sit amet consectetur
            adipiscing elit. Eget nunc lobortis mattis aliquam faucibus. Sem
            fringilla ut morbi tincidunt augue. Sit amet purus gravida quis
            blandit turpis cursus. Morbi quis commodo odio aenean sed. Et
            malesuada fames ac turpis egestas integer eget. Eget egestas purus
            viverra accumsan in nisl nisi scelerisque. Odio facilisis mauris sit
            amet massa vitae tortor condimentum lacinia. Ac placerat vestibulum
            lectus mauris ultrices eros. Enim eu turpis egestas pretium aenean
            pharetra magna ac placerat. Dolor sit amet consectetur adipiscing
            elit. Nunc sed id semper risus in hendrerit gravida. Ullamcorper a
            lacus vestibulum sed. Vulputate sapien nec sagittis aliquam. Proin
            fermentum leo vel orci porta. Risus ultricies tristique nulla
            aliquet. Odio eu feugiat pretium nibh ipsum consequat nisl vel
            pretium. Purus sit amet volutpat consequat mauris. Ac tincidunt
            vitae semper quis lectus nulla at volutpat diam. Tellus molestie
            nunc non blandit massa enim nec dui nunc. Elementum pulvinar etiam
            non quam lacus. Nulla pellentesque dignissim enim sit amet venenatis
            urna. Posuere lorem ipsum dolor sit amet consectetur adipiscing
            elit. Eu feugiat pretium nibh ipsum consequat nisl vel pretium. Id
            leo in vitae turpis. Sem integer vitae justo eget magna fermentum.
            Convallis a cras semper auctor neque vitae. Leo urna molestie at
            elementum. Erat pellentesque adipiscing commodo elit at imperdiet
            dui accumsan. Urna porttitor rhoncus dolor purus non. Neque ornare
            aenean euismod elementum nisi. Ipsum consequat nisl vel pretium
            lectus quam id leo in. Quam id leo in vitae turpis. Nisl nunc mi
            ipsum faucibus vitae aliquet nec ullamcorper. Sed cras ornare arcu
            dui. Nunc sed velit dignissim sodales ut. Enim blandit volutpat
            maecenas volutpat blandit aliquam etiam erat velit. Rutrum quisque
            non tellus orci ac auctor augue. Sed risus ultricies tristique nulla
            aliquet enim. Dignissim enim sit amet venenatis urna cursus. Enim
            neque volutpat ac tincidunt. Sed adipiscing diam donec adipiscing
            tristique. Ultrices dui sapien eget mi proin sed. Massa tincidunt
            nunc pulvinar sapien et ligula ullamcorper malesuada proin. Iaculis
            eu non diam phasellus vestibulum lorem. Facilisis mauris sit amet
            massa vitae. Interdum velit laoreet id donec ultrices tincidunt. Et
            malesuada fames ac turpis egestas maecenas. Integer eget aliquet
            nibh praesent. Vel quam elementum pulvinar etiam. In arcu cursus
            euismod quis viverra nibh cras. Faucibus pulvinar elementum integer
            enim neque volutpat. Fermentum odio eu feugiat pretium nibh.
            Placerat in egestas erat imperdiet. Dictumst quisque sagittis purus
            sit amet volutpat consequat mauris. Ipsum dolor sit amet consectetur
            adipiscing elit..</span
          >
        </p>

        <!--<button
          type="button"
          class="btn btn-primary er fs-6 px-8 py-4"
          data-bs-toggle="modal"
          :data-bs-target="`#${modalId}`"
        >
          {{ buttonText }}
        </button>-->
      </div>

      <div class="text-center px-5">
        <img
          src="/media/illustrations/dozzy-1/10.png"
          alt=""
          class="mw-100 mh-300px"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from "vue";
import { setCurrentPageBreadcrumbs } from "@/core/helpers/breadcrumb";
import { getIllustrationsPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "about-us",
  setup() {
    onMounted(() => {
      setCurrentPageBreadcrumbs("About Us", []);
    });

    return {
      getIllustrationsPath,
    };
  },
});
</script>
