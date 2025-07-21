<template>
    <v-dialog v-model="internalValue" max-width="400">
        <v-card>
            <v-card-title class="d-flex justify-space-between">
                <span>{{ title }} ({{ data?.length || 0 }})</span>
                <v-btn icon @click="close">
                    <v-icon>mdi-close</v-icon>
                </v-btn>
            </v-card-title>

            <v-card-text>
                <v-simple-table>
                    <thead>
                        <tr>
                            <th v-for="(header, index) in headers" :key="index">{{ header.text }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(row, index) in data" :key="row?.[keys.idKey] || index" style="cursor: pointer"
                            @click="selectRow(row)">
                            <td>{{ row?.[keys.firstKey] || '-' }}</td>
                            <td>{{ row?.[keys.secondKey] || '-' }}</td>
                        </tr>
                    </tbody>

                </v-simple-table>
            </v-card-text>
        </v-card>
    </v-dialog>
</template>

<script>
export default {
    name: "DialogBox",
    props: {
        value: {
            type: Boolean,
            required: true,
        },
        title: {
            type: String,
            default: "",
        },
        data: {
            type: Array,
            default: () => [],
        },
        keys: {
            type: Object,
            required: true,
            default: () => ({}),
        },
        headers: {
            type: Array,
            default: () => [
                { text: "Name", value: "name" },
                { text: "Phone", value: "phone" },
            ],
        },
    },
    computed: {
        internalValue: {
            get() {
                return this.value;
            },
            set(value) {
                this.$emit("input", value);
            },
        },
    },
    methods: {
        close() {
            this.internalValue = false;
        },
        selectRow(row) {
            this.$emit('select', row); // Emit selected row to parent
        }
    },
};
</script>