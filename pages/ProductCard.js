import Image from 'next/image';
import Link from 'next/link';

const ProductCard = ({ id, name, image, price, discountedPrice, url }) => {
  return (
    <Link href={`/product/${id}`}>
      <a className="flex flex-col items-center bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-lg shadow-md p-4 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg">
        <Image
          src={image}
          alt={name}
          width={200}
          height={200}
          className="w-full h-full object-cover rounded-lg mb-2"
        />
        <h3 className="text-lg font-semibold mb-1">{name}</h3>
        <div className="flex items-center">
          {discountedPrice && (
            <>
              <span className="line-through mr-2">${price}</span>
              <span className="text-red-500">${discountedPrice}</span>
            </>
          )}
          {!discountedPrice && <span className="text-gray-800">${price}</span>}
        </div>
      </a>
    </Link>
  );
};

export default ProductCard;