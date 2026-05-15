import SaleItem from "@/components/sale-item";
//import sales from '@/mock/sales.json';
import type SaleData from "@/types";
import { ENV } from '@/env';
import style from './page.module.css';

export default async function Home() {

  //브라우저에서 10초에 한번씩 fetch
  const response = await fetch(`${ENV.API_URL}/sales/recent`, {next: {revalidate: 10}}); 
  
  const data = await response.json();
  const sales: SaleData[] = data.documents;
  
  return (
    <div className={style.container}> 
      <h3>최근 등록 상품</h3>
      {/* <h5>인덱스 페이지시작 src/app/page.tsx</h5> */}
      {sales.map ((sale) => {
        return <SaleItem key={sale.id} {...sale}/>
      })}
      {/* <h5>인덱스 페이지종료 src/app/page.tsx</h5> */}
    </div>
  );
}
