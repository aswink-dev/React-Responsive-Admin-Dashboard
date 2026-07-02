export default function ProductsTable({ products }) {
  return (
    <>
      <div className="grid gap-4 sm:hidden">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-xl bg-white p-4 shadow transition-colors duration-300 dark:bg-slate-800"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate font-semibold text-gray-900 dark:text-white">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {product.category}
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                {product.price}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm dark:border-slate-700">
              <span className="text-gray-500 dark:text-gray-400">Stock</span>
              <span className="font-medium text-gray-800 dark:text-gray-200">
                {product.stock}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl bg-white shadow transition-colors duration-300 dark:bg-slate-800 sm:block">

      <table className="w-full text-gray-700 dark:text-gray-300">

        <thead className="bg-gray-100 dark:bg-slate-700">

          <tr className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition">

            <th className="p-4 text-left">Product</th>

            <th className="p-4 text-left">Category</th>

            <th className="p-4 text-left">Price</th>

            <th className="p-4 text-left">Stock</th>

          </tr>

        </thead>

        <tbody>

          {products.map((product) => (

            <tr
              key={product.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">{product.name}</td>

              <td className="p-4">{product.category}</td>

              <td className="p-4">{product.price}</td>

              <td className="p-4">{product.stock}</td>

            </tr>

          ))}

        </tbody>

      </table>

      </div>
    </>
  );
}
