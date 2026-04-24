"use client";

import { useState, useMemo } from "react";
import { getProducts } from "@/services/productService";

export function useProducts({ category, search, sort } = {}) {
  const products = useMemo(
    () => getProducts({ category, search, sort }),
    [category, search, sort]
  );
  return { products };
}
