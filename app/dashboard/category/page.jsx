"use client";

import { useRef } from "react";
import { MdOutlineCategory, MdOutlineAccountTree } from "react-icons/md";
import AddCategory from "./addCategory/addCategory";
import CategoryList from "./categoryList/categoryList";
import SubCategoryList from "./subCategoryList/subCategoryList";
import SubCategoryModal from "./categoryList/subCategoryModal";
import styles from "./catalog.module.css";

export default function Category() {
  const childRef = useRef();
  const subchildRef = useRef();

  return (
    <div className={styles.catalog}>
      <section className={styles.panel} aria-labelledby="category-list-heading">
        <header className={styles.heading}>
          <span className={styles.icon}><MdOutlineCategory aria-hidden="true" /></span>
          <div className={styles.title}>
            <h2 id="category-list-heading">Property categories</h2>
            <p>Group listings by property type.</p>
          </div>
          <AddCategory childRef={childRef} />
        </header>
        <CategoryList ref={childRef} />
      </section>

      <section className={styles.panel} aria-labelledby="subcategory-list-heading">
        <header className={styles.heading}>
          <span className={styles.icon}><MdOutlineAccountTree aria-hidden="true" /></span>
          <div className={styles.title}>
            <h2 id="subcategory-list-heading">Subcategories</h2>
            <p>Organize listings within each category.</p>
          </div>
          <SubCategoryModal subchildRef={subchildRef} />
        </header>
        <SubCategoryList ref={subchildRef} />
      </section>
    </div>
  );
}
