import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './index.css'
import './style.css'
import App from './App.vue'

import PrimeVue from "primevue/config";
import Aura from "@primevue/themes/aura";
import Menubar from 'primevue/menubar';
import Drawer from 'primevue/drawer';
import Fieldset from 'primevue/fieldset';
import Divider from 'primevue/divider';

import Button from "primevue/button";
import Toast from 'primevue/toast'
import ToastService from "primevue/toastservice";
import Textarea from 'primevue/textarea';

import InputGroup from 'primevue/inputgroup';
import InputText from 'primevue/inputtext';
import InputMask from 'primevue/inputmask';
import InputNumber from 'primevue/inputnumber';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Checkbox from 'primevue/checkbox';
import Select from 'primevue/select';
import SelectButton from 'primevue/selectbutton';
import ColorPicker from 'primevue/colorpicker';


const app = createApp(App)

app.use(PrimeVue, {
  theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.my-app-dark',
        // cssLayer: {
        //   name: 'primevue',
        //   order: 'tailwind-base, primevue, tailwind-utilities'
        // }
      }
  },
});
app.use(ToastService);

app.component("Menubar", Menubar)
app.component("Drawer", Drawer)
app.component("Fieldset", Fieldset);
app.component("Divider", Divider);

app.component("Button", Button);
app.component("Toast", Toast);

app.component("InputGroup", InputGroup);
app.component("InputText", InputText);
app.component("InputMask", InputMask);
app.component("InputNumber", InputNumber);
app.component("IconField", IconField);
app.component("InputIcon", InputIcon);
app.component("Checkbox", Checkbox);
app.component("Select", Select);
app.component("SelectButton", SelectButton);
app.component("ColorPicker", ColorPicker);
app.component("Textarea", Textarea);

app.use(createPinia())
app.mount('#app')
