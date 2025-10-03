import { BehaviorSubject } from "rxjs";

export function syncWithStorage(tokenSubject: BehaviorSubject<string | null>) {
    window.addEventListener('storage', () => {
        tokenSubject.next(localStorage.getItem('token'))
    })
}