/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Alert, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import useFetcher from '@/hooks/useFetcher'
import { ApiResponseDummy, productsType } from '@/types/common'
import { BadgeAlert, OctagonAlert, Star, StarHalf, StarOff } from 'lucide-react'
import Image from 'next/image'
import JobContainerLoading from './loading'
// import ImagesNoData from '@/public/images/datanotfound.jpg'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
type RatingProps = {
  value: number
  max?: number
}

const StarRatingLucide: React.FC<RatingProps> = ({ value, max = 5 }) => {
  const stars = []

  for (let i = 1; i <= max; i++) {
    if (value >= i) {
      stars.push(
        <Star key={i} className="text-yellow-500 fill-yellow-500" size={20} />,
      )
    } else if (value >= i - 0.5) {
      stars.push(
        <StarHalf
          key={i}
          className="text-yellow-500 fill-yellow-500"
          size={20}
        />,
      )
    } else {
      stars.push(<StarOff key={i} className="text-gray-300" size={20} />)
    }
  }

  return <div className="flex gap-1">{stars}</div>
}

export default function HomepageproductContainer() {
  const { data: products, isLoading } = useFetcher<
    ApiResponseDummy<productsType[]>
  >({
    path: 'products',
  })

  return (
    <div className="container mx-auto flex justify-around items-center flex-col py-14">
      <h1 className="text-3xl font-semibold tracking-wider uppercase">
        products
      </h1>
      {!isLoading && !products?.products?.length && (
        <div className="flex justify-center items-center mt-10">
          <Alert variant="default">
            <OctagonAlert />
            <AlertTitle>No products have been posted</AlertTitle>
          </Alert>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-10 w-full">
        {isLoading && !products?.products?.length ? (
          <JobContainerLoading />
        ) : (
          products?.products?.map((product: any, index) => (
            <Card key={String(index)} className="w-full max-w-sm p-0">
              <div className="w-full h-[300px] relative overflow-hidden">
                <Image
                  src={
                    Array.isArray(product.images) &&
                    product.images.length > 0 &&
                    product?.images?.[0]
                      ? product.images?.[0]
                      : 'data:image/jpeg;base64,...'
                  }
                  fill
                  unoptimized
                  className="object-cover object-center rounded-t-2xl"
                  alt=""
                />
                {product.discountPercentage && (
                  <div className="p-2">
                    <Badge
                      variant={
                        product.discountPercentage ? 'default' : 'outline'
                      }
                      className="absolute"
                    >
                      {product.discountPercentage}%
                    </Badge>
                  </div>
                )}
              </div>
              <CardHeader>
                <div className="flex justify-end">
                  <StarRatingLucide value={product.rating} />
                </div>
                <CardTitle className="text-xl">{product.title}</CardTitle>
                <CardDescription className="flex justify-start items-center text-lg">
                  $ {product.price}
                </CardDescription>
                <CardDescription className="flex items-center gap-2">
                  <BadgeAlert />
                  {product.stock} products
                </CardDescription>
              </CardHeader>
              <CardFooter className="p-4 flex justify-end">
                <Link href={`/product/${product.id}`}>
                  <Button size="default" type="button">
                    Detail
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          )) || null
        )}
      </div>
    </div>
  )
}
