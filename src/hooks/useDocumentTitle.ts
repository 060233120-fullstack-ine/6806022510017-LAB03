// custom hook สำหรับตั้งชื่อแท็บ
//
// CP4
//   - useEffect ตั้ง document.title ตาม title ที่รับมา
//   - ใส่ title ใน dependency array

import { useEffect } from "react";

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
