"use client"; //ນຳເຂົ້າ useEffect ແລະ useState ຈາກ React ໂດຍcode ຈະrunໃນbrowser

import { useEffect, useState } from "react"; //ເກັບສະຖານະ(state) ແລະ ຈັດການຜົນຂໍ້ມູນຂອງຄໍາຮ້ອງຂໍ(fetch)

type Product = { //ກຳນົດຊະນິດຂໍ້ມູນ Product
    id: string;
    name: string;
    data: Record<string, string | number> | null;
};

export default function Home() { //ຟັງຊັນຫນ້າຫຼັກ 
    const [products, setProducts] = useState<Product[]>([]); //ເກັບລາຍການສິນຄ້າທີ່ດຶງມາຈາກAPI, ຄ່າເລີ່ມຕົ້ນເປັນarrayວ່າງ
    const [loading, setLoading] = useState(true); //ເກັບສະຖານະການໂຫຼດຂໍ້ມູນຫຼືບໍ່, true ແມ່ນກຳລັງໂຫຼດ, false ແມ່ນໂຫຼດແລ້ວ

    useEffect(() => { //ເຮັດວຽກເມື່ອຄໍາຮ້ອງຂໍ(fetch) ແລະ ອັບເດດສະຖານະ, ຈະrun ເທື່ອດຽວເມື່ອຫນ້າເວັບຖືກໂຫຼດ
        fetch("https://api.restful-api.dev/objects") //ເອີ້ນ API ເພື່ອດຶງຂໍ້ມູນ
            .then((res) => res.json()) //ແປງຂໍ້ມູນທີ່ດຶງມາເປັນແບບ JSON
            .then((data) => setProducts(data)) //ເອົາຂໍ້ມູນທີ່ໄດ້ໄປເກັບໃນProducts
            .catch((err) => console.error(err)) //ຈັດການຂໍ້ຜິດພາດຖ້າມີ errorຖ້າເອີ້ນ API ບໍ່ສຳເລັດ
            .finally(() => setLoading(false)); //ບໍ່ວ່າຈະສຳເລັດຫຼືຜິດພາດ, ຈະຕ້ອງເອີ້ນ setLoading(false) ເພື່ອປ່ຽນສະຖານະໂຫຼດໃນເວລານັ້ນ
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-xl">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-2xl font-bold mb-6 text-center">Products</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl shadow-md p-5"
                    >
                        <p className="text-sm mb-1">ID: {item.id}</p>
                        <h2 className="text-lg font-semibold mb-3">
                            {item.name}
                        </h2>

                        <div className="text-sm text-gray-700">
                            <p className="font-medium mb-1">ລາຍລະອຽດ</p>

                            {item.data ? (
                                <ul className="list-disc list-inside space-y-1">
                                    {Object.entries(item.data).map(
                                        ([key, value]) => (
                                            <li key={key}>
                                                <span className="font-semibold">
                                                    {key}:
                                                </span>{" "}
                                                {String(value)}
                                            </li>
                                        )
                                    )}
                                </ul>
                            ) : (
                                <p className="italic text-gray-400">
                                    ບໍ່ມີຂໍ້ມູນ
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
