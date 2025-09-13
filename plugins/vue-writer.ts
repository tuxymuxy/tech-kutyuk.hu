import { VueWriter } from 'vue-writer';
import { defineComponent, h } from 'vue';

export default defineNuxtPlugin((nuxtApp) => {
  if (process.server) {
    // On the server, register a dummy component that renders nothing.
    // This satisfies the server-renderer so it doesn't complain.
    const StubComponent = defineComponent({
      render: () => h('div'),
    });
    nuxtApp.vueApp.component('VueWriter', StubComponent);
  } else {
    // On the client, register the real VueWriter component.
    nuxtApp.vueApp.component('VueWriter', VueWriter);
  }
});