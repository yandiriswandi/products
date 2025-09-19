'use client'
import LoadingOverlay from '@/components/LoadingOverlay'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import useFetcher from '@/hooks/useFetcher'
import { productsType } from '@/types/common'
import { Star, StarHalf, StarOff } from 'lucide-react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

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

export default function FormDetailRooms() {
  const params = useParams()
  const { data: products, isLoading } = useFetcher<productsType>({
    path: `products/${params.id}`,
  })

  return (
    <div className="mt-[5rem] p-4">
      <LoadingOverlay isLoading={isLoading} />
      <div className="w-full relative overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={10}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          className="w-full h-[40rem]"
        >
          {products?.images?.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div className="w-full h-full">
                <Image
                  src={img}
                  alt={`slide-${idx}`}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {products?.discountPercentage && (
          <div className="p-4 absolute top-0 left-0">
            <Badge
              variant={products?.discountPercentage ? 'default' : 'outline'}
              className="absolute text-xl"
            >
              {products?.discountPercentage} %
            </Badge>
          </div>
        )}
      </div>
      <div className="px-2 text-xl">$ {products?.price}</div>

      <div className="">
        <div className="flex items-center gap-2 my-4">
          <h2 className="text-2xl font-semibold">{products?.title}</h2>
          <Badge variant="secondary" className="bg-sky-600 text-white text-lg">
            {products?.category}
          </Badge>
        </div>
        <div>
          <StarRatingLucide value={products?.rating || 0} />
        </div>
        <div className="my-2 text-gray-600 text-lg font-semibold">
          {products?.brand} <div>{products?.sku}</div>
        </div>

        <div className="my-2">stock : {products?.stock}</div>
        <p className="mt-4">{products?.description}</p>
      </div>
      <h1 className="text-2xl font-semibold mt-4 p-2 ">Reviews</h1>
      {products?.reviews?.map((review, index) => {
        return (
          <Card className="mt-4 p-4" key={index}>
            <div className="flex items-center gap-4 px-2">
              <label htmlFor="" className="font-semibold">
                {review?.reviewerName}
              </label>
              <div className="flex">
                {[...Array(5)].map((star, index) => {
                  const currentRate = index + 1
                  return (
                    <div key={currentRate}>
                      <label htmlFor={`rate-${currentRate + 1}`}>
                        <input
                          type="radio"
                          id={`rate-${currentRate + 1}`}
                          name="rate"
                          hidden
                          value={currentRate}
                        />
                        <Star
                          size={30}
                          color="yellow"
                          className={`${
                            Number(currentRate) <= Number(review?.rating)
                              ? '  fill-yellow-500'
                              : ' fill-gray-700'
                          }`}
                        />
                      </label>
                    </div>
                  )
                })}
              </div>
            </div>
            <p className="px-2"> {review.comment}</p>
            {/* <div>{new Date(review.date)}</div> */}
          </Card>
        )
      })}
    </div>
  )
}
