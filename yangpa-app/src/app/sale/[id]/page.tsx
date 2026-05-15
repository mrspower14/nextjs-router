import style from './page.module.css';
import type SaleData from '@/types';
import Image from 'next/image';
// import sales from '@/mock/sales.json';
import { ENV } from '@/env';

export default async function Page({params}: {params: Promise<{id: string}> }) {

    let sales: SaleData[];

    try {
        const { id } = await params;
        const response = await fetch(`${ENV.API_URL}/sales/${id}`);
        if (!response.ok) throw new Error(response.statusText);
    
        const data = await response.json();
        sales = data.documents; 
    } catch (err) {
        console.log(err);
        return <div>상품에 오류가 있습니다. 재조회 하세요.</div>;
    }

    const { productName, description, price, photo } = sales[0];
    const imageUrl = `${ENV.IMAGE_URL}/${photo}`;

    return (
        <div className={style.container}>
            <h1>상품 상세 페이지</h1>
            <div className={style.cover_img_container} style={{backgroundImage: `url('${imageUrl}')`}}>
                <Image className={style.cover_img} src={imageUrl} alt={`${productName}의 사진`} width={300} height={300} />
            </div>
            <div className={style.title}>{productName}</div>
            <div className={style.price}>{price.toLocaleString()}원</div>
            <div className={style.description}>{description}</div>
        </div>

    );
}