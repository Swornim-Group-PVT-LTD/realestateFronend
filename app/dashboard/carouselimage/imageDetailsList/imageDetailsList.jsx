import { useEffect, useState, forwardRef, useImperativeHandle, useContext } from "react";
import { Modal, Spinner, Button } from "flowbite-react";
import { MdOutlineImage, MdOutlineEdit, MdOutlineVisibility } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";
import apiFetch from "@/app/urlConfig/apiFetch";
import BASE_URL from "../../../urlConfig/urlConfig";
import SERVER_URL from "../../../urlConfig/serverUrl";
import { Pagination } from "@/app/ui-component/dashboard/table/table";
import { SearchContext } from "../../SearchContext";
import styles from "../carousel.module.css";

const listUrl = `${BASE_URL}/Caruosel/CaruoselList`;
const updateUrl = `${BASE_URL}/Caruosel/CaruoselInfoUpdate`;
const pageSize = 6;
const sorting = [
  ["", "Default order"],
  ["caruoselTitle", "Title A–Z"],
  ["imageName", "Filename A–Z"],
];

function imageSource(path) {
  if (!path) return null;
  try {
    const url = new URL(path.replace(/^~/, ""), `${SERVER_URL}/`);
    return url.origin === new URL(SERVER_URL).origin ? url.href : null;
  } catch {
    return null;
  }
}

function SlideImage({ slide, large = false }) {
  const source = imageSource(slide.imagePath);
  const [failed, setFailed] = useState(false);
  if (!source || failed) return <MdOutlineImage className={styles.placeholder} aria-label="Image unavailable" role="img" />;

  return <Image
    src={source}
    alt={large ? slide.caruoselTitle || "Carousel slide" : ""}
    fill
    sizes={large ? "(max-width: 768px) 100vw, 650px" : "(max-width: 768px) 100vw, 360px"}
    onError={() => setFailed(true)}
  />;
}

const ImageDetailsList = forwardRef(function ImageDetailsList(_, ref) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("");
  const [preview, setPreview] = useState(null);
  const [statusSlide, setStatusSlide] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [statusError, setStatusError] = useState(false);
  const { searchQuery, setSearchQuery } = useContext(SearchContext);

  async function fetchData(signal) {
    setLoading(true);
    setLoadError(false);
    try {
      const response = await apiFetch(listUrl, { signal });
      if (!response.ok) throw new Error("Unable to load images");
      const result = await response.json();
      if (!Array.isArray(result)) throw new Error("Unexpected image list");
      if (!signal?.aborted) setImages(result);
    } catch {
      if (!signal?.aborted) setLoadError(true);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useImperativeHandle(ref, () => ({ fetchData }));

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, []);

  const query = searchQuery.trim().toLowerCase();
  const results = images.filter((image) => [
    image.caruoselTitle, image.imageName, image.caruoselLink, image.status === true ? "Active" : "Inactive",
  ].some((field) => String(field ?? "").toLowerCase().includes(query)));

  if (sort) results.sort((a, b) => String(a[sort] ?? "").localeCompare(String(b[sort] ?? ""), undefined, { sensitivity: "base" }));
  const totalPages = Math.ceil(results.length / pageSize);
  const visiblePage = Math.min(page, Math.max(1, totalPages));
  const visible = results.slice((visiblePage - 1) * pageSize, visiblePage * pageSize);

  async function updateStatus() {
    if (updating || !statusSlide) return;
    setUpdating(true);
    setStatusError(false);
    try {
      const details = await apiFetch(`${updateUrl}?id=${encodeURIComponent(statusSlide.id)}`);
      if (!details.ok) throw new Error("Unable to load current status");
      const { status } = await details.json();
      const { id, imagePath, imageName, caruoselTitle, caruoselDescription, caruoselLink, deleted } = statusSlide;
      const nextStatus = status !== true;
      const response = await apiFetch(updateUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, imagePath: imagePath?.replace(/~/g, ""), imageName, caruoselTitle, caruoselDescription, caruoselLink, status: nextStatus, deleted }),
      });
      if (!response.ok) throw new Error("Unable to update status");
      setStatusSlide(null);
      await fetchData();
    } catch {
      setStatusError(true);
    } finally {
      setUpdating(false);
    }
  }

  return (
    <section className={styles.library} aria-labelledby="slide-library-title">
      <header className={styles.libraryHeading}>
        <div>
          <h2 id="slide-library-title">Slide library</h2>
          {!loading && !loadError && <p role="status">{results.length} {query ? "matching " : ""}{results.length === 1 ? "slide" : "slides"}</p>}
        </div>
        <div className={styles.libraryControls}>
          {query && <button type="button" className={styles.secondary} onClick={() => { setSearchQuery(""); setPage(1); }}>Show all</button>}
          <label>Sort by
            <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
              {sorting.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </label>
        </div>
      </header>

      {loading ? (
        <div className={styles.empty}><Spinner aria-label="Loading slides" /></div>
      ) : loadError ? (
        <div className={styles.empty}>
          <p role="alert">The slide library could not be loaded.</p>
          <button type="button" className={styles.secondary} onClick={() => fetchData()}>Retry</button>
        </div>
      ) : visible.length ? (
        <div className={styles.grid}>
          {visible.map((slide) => {
            const title = slide.caruoselTitle || "Untitled slide";
            const active = slide.status === true;
            return (
              <article className={styles.card} key={slide.id}>
                <button type="button" className={styles.cardImage} onClick={() => setPreview(slide)} aria-label={`Preview ${title}`}>
                  <SlideImage key={slide.imagePath} slide={slide} />
                  <span><MdOutlineVisibility aria-hidden="true" /> Preview</span>
                </button>
                <div className={styles.cardBody}>
                  <h3>{title}</h3>
                  {slide.caruoselDescription && <p className={styles.description}>{slide.caruoselDescription}</p>}
                  {slide.caruoselLink && <p className={styles.destination} title={slide.caruoselLink}>{slide.caruoselLink}</p>}
                </div>
                <footer className={styles.cardActions}>
                  <button type="button" role="switch" aria-label={`Active status for ${title}`} aria-checked={active}
                    className={styles.status} onClick={() => { setStatusError(false); setStatusSlide(slide); }}>
                    <span aria-hidden="true" /> {active ? "Active" : "Inactive"}
                  </button>
                  <Link className={styles.secondary} href={`/dashboard/carouselimage/updateCarouselImage/${slide.id}`} aria-label={`Edit ${title}`}>
                    <MdOutlineEdit aria-hidden="true" /> Edit
                  </Link>
                </footer>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.empty}>
          <MdOutlineImage aria-hidden="true" />
          <strong>{query ? "No matching slides" : "No slides yet"}</strong>
          <p>{query ? "Try another search or choose Show all." : "Choose Add slide to upload your first carousel image."}</p>
        </div>
      )}

      {totalPages > 1 && <div className={styles.pagination}><Pagination currentPage={visiblePage} totalPages={totalPages} onPageChange={setPage} showIcons /></div>}

      <Modal show={Boolean(preview)} onClose={() => setPreview(null)} size="3xl">
        <Modal.Header>{preview?.caruoselTitle || "Slide preview"}</Modal.Header>
        <Modal.Body>
          {preview && <div className={styles.largePreview}><SlideImage slide={preview} large /></div>}
        </Modal.Body>
      </Modal>

      <Modal show={Boolean(statusSlide)} onClose={() => { if (!updating) setStatusSlide(null); }}>
        <Modal.Header>{statusSlide?.status === true ? "Deactivate slide?" : "Activate slide?"}</Modal.Header>
        <Modal.Body>
          <p>{statusSlide?.status === true ? "This slide will be hidden from the carousel." : "This slide will be visible in the carousel."}</p>
          {statusError && <p className={styles.error} role="alert">Status could not be updated. Try again.</p>}
        </Modal.Body>
        <Modal.Footer>
          <Button disabled={updating} onClick={updateStatus}>{updating ? "Updating…" : "Confirm"}</Button>
          <Button color="gray" disabled={updating} onClick={() => setStatusSlide(null)}>Cancel</Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
});

export default ImageDetailsList;
