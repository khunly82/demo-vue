import { ref } from "vue";

export class LoadingService {
    isLoading = ref<boolean>(false)
}

export const loadingSymbol = Symbol('LoadingService')