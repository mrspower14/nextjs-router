import type SaleData from '@/types';
import Image from 'next/image';
import style from './sale-item.module.css';
import { ENV } from '@/env';
import Link from 'next/link';

export default function SaleItem({ id, productName, description, price, photo } : SaleData) {

    const imageUrl = `${ENV.IMAGE_URL}/${photo}`;
    
    return (
        <Link href={`/sale/${id}`} className={style.container}>
            {/* <div > */}
                {/* <h6>상품페이지 시작 src/components/sale-item.tsx {id}</h6> */}
                <Image className={style.imamge} src={imageUrl} alt={`${productName}의 사진`} width={100} height={100}/>
                <div>
                    <div className={style.title}>상품명: { productName }</div>
                    <div className={style.description}>설명: {description}</div>
                    <div className={style.price}>가격: {price}원</div>
                </div>
                {/* <h6>상품페이지 종료 src/components/sale-item.tsx {id}</h6> */}
            {/* </div> */}
        </Link>
    );
}