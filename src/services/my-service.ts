import { ref } from "vue";

export class MyService {
    count = ref(0)

    increase() {
        this.count.value++
    }
}