<template>
  <div>
    <p class="mt-10">
    {{$t("inviteemployeeimportdata")}}
    </p>
    <div class="input-group my-5">
      <input
          id="clipboard_input"
          ref="clipboard_input"
          type="text"
          class="form-control"
          :value="'https://dashboard.rhome.world/onboarding_employee/' + companyName"
      />
      <button class="btn btn-primary" ref="clipboard_btn" data-clipboard-target="#clipboard_input">
        {{$t("copy")}}
      </button>
    </div>
  </div>
</template>

<script lang="js">
import { defineComponent } from 'vue';
import ClipboardJS from "clipboard";

export default defineComponent({
    name: "CopyToClipboard",
    props: {
        companyName: String
    },
    mounted() {
        const target = this.$refs.clipboard_input;
        const button = this.$refs.clipboard_btn; 

        const clipboard = new ClipboardJS(button, {
            target: target,
            text: function() {
                return target.value;
            }
        });

        clipboard.on('success', function(e) {
            const currentLabel = button.innerHTML;

            if(button.innerHTML === 'Copied!'){
                return;
            }

            button.innerHTML = 'Copied!';

            setTimeout(function(){
                button.innerHTML = currentLabel;
            }, 3000)
        });
    }
})
</script>
