import { useState, useEffect } from "react"
export function useLocalStorage(nameStorage) {
    const [todoList, setTodo] = useState(() => {
        try {
            const storeList = localStorage.getItem(nameStorage);
            return storeList ? JSON.parse(storeList) : [];
        }
        catch (error) { console.error("Dữ liệu tải xuống bị lỗi"); return [] }

    })
    //lưu localStorage
    useEffect(() => { localStorage.setItem(nameStorage, JSON.stringify(todoList)) }, [todoList])
    return [todoList, setTodo];
}