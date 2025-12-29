import { UseIntersectionObserverOptions } from '@vueuse/core';

export function useIsVisible(
    target: Ref<HTMLElement | null> | HTMLElement,
    options: UseIntersectionObserverOptions = {}
): Ref<boolean> {
    const visible = ref(false);
    const { stop } = useIntersectionObserver(
        target,
        ([{ isIntersecting }]) => {
            if (isIntersecting) {
                visible.value = true;
                stop();
            }
        },
        options
    );

    return visible;
}
