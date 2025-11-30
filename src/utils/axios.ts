import { ref } from 'vue'
import axios from 'axios'

export function useAxios<T>(url: string) {
    const data = ref<T | null>(null)
    const loading = ref(true)
    const error = ref<string | null>(null)

    const fetchData = async (): Promise<void> => {
        loading.value = true
        error.value = null

        try {
            const res = await axios.get<T>(url)
            data.value = res.data
        } catch (err: any) {
            error.value = err.message || 'Unknown error'
        } finally {
            loading.value = false
        }
    }

    // auto fetch sekali saat composable pertama dipanggil
    fetchData()

    return { data, loading, error, refetch: fetchData }
}
