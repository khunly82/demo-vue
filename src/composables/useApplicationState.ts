import { LoadingService, loadingSymbol } from "@/services/loading-service";
import { inject } from "vue";

export function useLoadingForm() {
    const loader = inject<LoadingService>(loadingSymbol)!
    
    function executeWithLoading(callback: (...args: any) => Promise<any>, ...args: any) {
        loader.isLoading.value = true
        callback(...args).finally(() => {
            loader.isLoading.value = false
        })
    }

    return { executeWithLoading }
}