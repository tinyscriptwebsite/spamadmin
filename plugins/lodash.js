import Vue from "vue";
import _ from "lodash";

// Either use $_ (but this might conflict with other things)
Vue.use(_);

Vue.prototype.$_ = _;

// Or better, use a more descriptive name
Vue.prototype.$lodash = _;
