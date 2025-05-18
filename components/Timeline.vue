    <template>
        <div>
            <a text @click="drawer = true" class="black--text d-flex align-center justify-end" rounded>
                View
            </a>
            <v-navigation-drawer v-model="drawer" fixed right width="450" app>
                <div class="charts-slider-1 active" id="nc-timeline">
                    <div class="charts-header mb-3">
                        <p class="charts-title-1">{{ title }}</p>
                        <a @click="drawer = false" class="charts-closer" title="Close"><i class="fas fa-times"></i></a>
                    </div>
                    <div class="accordion cust-acc-1">
                        <div v-for="(item, index) in items" :key="item.first" class="accordion-item">
                            <button class="accordion-button shadow-none collapsed" type="button"
                                data-bs-toggle="collapse" :data-bs-target="`#pq-acc-${index}`" aria-expanded="false"
                                :aria-controls="`pq-acc-${index}`">
                                <div class="col-6">
                                    <p class="pq-title-1">{{ item.first }}</p>
                                </div>
                                <div class="col-6 text-end">
                                    <p class="pq-text-2 pe-4">{{ item.second }}</p>
                                </div>
                            </button>
                            <div :id="`pq-acc-${index}`" class="accordion-collapse collapse" style="">
                                <div class="accordion-body">
                                    <div v-for="detail in item.details" class="row mb-1">
                                        <div class="d-flex justify-space-between align-lg-center py-0 my-0">
                                            <p class="pq-title-2 py-0 my-0">
                                                {{ detail.first }}
                                            </p>
                                            <p class="pq-title-2 py-0 my-0">
                                                {{ detail.second }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </v-navigation-drawer>
        </div>
    </template>

<script>
export default {
    props: {
        title: {
            type: String,
            default: "",
        },
        items: {
            type: Array,
            default() {
                return [];
            },
        },
    },
    data() {
        return {
            drawer: false,
        };
    },
    watch: {
        items(val) {
            console.log(val);
        },
    },
};
</script>
