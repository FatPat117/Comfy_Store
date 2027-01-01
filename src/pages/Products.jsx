import React from "react";
import { useLoaderData } from "react-router-dom";
import { Filters, PaginationContainer, ProductsContainer } from "../components";
import { customFetch } from "../utils";

export default function Products() {
        const { products, meta } = useLoaderData();

        return (
                <>
                        <Filters />
                        <ProductsContainer />
                        <PaginationContainer />
                </>
        );
}

const allProductsQuery = (queryParams) => {
        const { search, category, company, order, price, shipping, page } = queryParams;

        return {
                queryKey: [
                        "products",
                        search ?? "",
                        category ?? "all",
                        company ?? "all",
                        order ?? "a-z",
                        price ?? 100000,
                        shipping ?? false,
                        page ?? 1,
                ],
                queryFn: () =>
                        customFetch("/products", {
                                params: queryParams,
                        }),
        };
};

export const loader =
        (queryClient) =>
        async ({ request }) => {
                const params = new URL(request.url).searchParams;
                const query = Object.fromEntries(params.entries());

                const response = await queryClient.ensureQueryData(allProductsQuery(query));
                const products = response.data.data;
                const meta = response.data.meta;

                return { products, meta, query };
        };
