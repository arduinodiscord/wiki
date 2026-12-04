<script setup>
const props = defineProps(['options']);
</script>

<template>
    <div class="checkboxes">
        <ul v-if="props.options.object && props.options.object.length" style="list-style: none;">
            <li v-for="(item, index) in props.options.object" :key="item.label || index">
                <div>
                    <input type="checkbox" :checked="Boolean(props.options.state)" disabled>
                    <label v-if="item.link"><a :href="item.link" target="_blank" rel="noopener noreferrer">{{
                        item.label
                    }}</a></label>
                    <label v-else>{{ item.label }}</label>
                </div>
            </li>
        </ul>
        <p v-else><em>None listed yet.</em></p>
    </div>
</template> 