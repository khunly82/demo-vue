import { computed, ref } from "vue";

export class MyService {
    count = ref(0)

    selectedCategory = ref<string|null>(null)
    search = ref<string|null>(null)

    list = ref([])

    filteredList = computed(() => this.list.value.filter())

    increase() {
        this.count.value++
    }

    get(cat: string|null, search: string|null) {
        return this.list.value.filter()
    }
}