"use client";

import { useState } from "react";
import { CakeSlice, Check, ChevronDown, CookingPot, DoorOpen, GlassWater, Leaf, Soup, Utensils, Wine } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/config/site";
import { saabaCourses, saabaPackages } from "@/config/saaba-menu";
import styles from "./SaabaMenu.module.css";

const occasionIcons = [Utensils, Leaf, DoorOpen, Wine, CakeSlice];
const courseIcons = [GlassWater, Soup, CookingPot, Leaf, CakeSlice];
type CourseId = (typeof saabaCourses)[number]["id"];

export default function Menu() {
  const [packageIndex, setPackageIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<number, string[]>>({});
  const [openCourse, setOpenCourse] = useState<CourseId | null>(null);
  const [guests, setGuests] = useState("");
  const [eventDate, setEventDate] = useState("");

  const activePackage = saabaPackages[packageIndex];
  const selected = drafts[packageIndex] ?? activePackage.items;
  const selectedSet = new Set<string>(selected);
  const courses = saabaCourses.map(course => ({
    ...course,
    selectedItems: course.groups.flatMap(group => group.items.filter(item => selectedSet.has(item))),
  }));
  const message = [
    "Hello Saaba, I'd like a catering quote.",
    "Package: " + activePackage.title,
    guests ? "Guests: " + guests : "",
    eventDate ? "Event date: " + eventDate : "",
    ...courses.filter(course => course.selectedItems.length)
      .map(course => course.title + ": " + course.selectedItems.join(", ")),
    "Please confirm availability and share a quote.",
  ].filter(Boolean).join("\n");

  function toggle(item: string) {
    setDrafts(previous => {
      const choices = previous[packageIndex] ?? activePackage.items;
      return {
        ...previous,
        [packageIndex]: choices.includes(item) ? choices.filter(name => name !== item) : [...choices, item],
      };
    });
  }

  return (
    <section id="menu" className={styles.section} data-hide-fab aria-labelledby="saaba-menu-heading">
      <div className={styles.shell}>
        <header className={styles.heading}>
          <p className="eyebrow eyebrow-center">SAABA FOOD MENU</p>
          <h2 id="saaba-menu-heading" className="display">A menu for your occasion.</h2>
          <p>Choose a suggested package, then add or remove dishes by course.</p>
        </header>

        <div className={styles.packages} role="group" aria-label="Occasion packages">
          {saabaPackages.map((option, index) => {
            const Icon = occasionIcons[index];
            return (
              <button key={option.id} type="button" aria-pressed={packageIndex === index}
                className={styles.package} onClick={() => {
                  setPackageIndex(index);
                  setOpenCourse(null);
                }}>
                <span className={styles.packageIcon}><Icon size={23} strokeWidth={1.6} aria-hidden="true"/></span>
                <strong>{option.title}</strong>
                <span className={styles.packageNote}>{option.note}</span>
                {packageIndex === index && <Check className={styles.packageCheck} size={15} aria-hidden="true"/>}
              </button>
            );
          })}
        </div>

        <div className={styles.layout}>
          <div className={styles.courses} aria-label="Customize your package">
            {courses.map((course, index) => {
              const Icon = courseIcons[index];
              const expanded = openCourse === course.id;
              const count = course.selectedItems.length;
              return (
                <div key={course.id} className={styles.course}>
                  <h3>
                    <button type="button" className={styles.courseButton} aria-expanded={expanded}
                      aria-controls={"saaba-course-" + course.id} onClick={() => setOpenCourse(expanded ? null : course.id)}>
                      <span className={styles.courseIcon}><Icon size={20} strokeWidth={1.7} aria-hidden="true"/></span>
                      <span>{course.title}</span>
                      <span className={styles.count}>{count} selected</span>
                      <ChevronDown className={styles.chevron} size={17} aria-hidden="true"/>
                    </button>
                  </h3>
                  <div id={"saaba-course-" + course.id} hidden={!expanded} className={styles.options}>
                    {expanded && <>
                      {count > 0 && (
                        <ul className={styles.picked} aria-label={"Selected " + course.title.toLowerCase()}>
                          {course.selectedItems.map(item => (
                            <li key={item}>
                              <button type="button" onClick={() => toggle(item)} aria-label={"Remove " + item}>{item}<span aria-hidden="true">×</span></button>
                            </li>
                          ))}
                        </ul>
                      )}
                      {course.groups.map(group => (
                        <details key={group.title} className={styles.foodGroup}>
                          <summary>{group.title}<ChevronDown size={15} aria-hidden="true"/></summary>
                          <div className={styles.dishes}>
                            {group.items.map(item => (
                              <label className={styles.dish} key={item}>
                                <input type="checkbox" checked={selectedSet.has(item)} onChange={() => toggle(item)}/>
                                <span>{item}</span>
                              </label>
                            ))}
                          </div>
                        </details>
                      ))}
                    </>}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className={styles.quote} aria-labelledby="saaba-package-title">
            <p className={styles.quoteLabel}>YOUR PACKAGE</p>
            <h3 id="saaba-package-title" className="display">{activePackage.title}</h3>
            <p className={styles.selection} role="status">{selected.length} {selected.length === 1 ? "item" : "items"} selected</p>
            {selected.length > 0 && (
              <details className={styles.review}>
                <summary>Review selected dishes <ChevronDown size={16} aria-hidden="true"/></summary>
                <ul>{courses.filter(course => course.selectedItems.length > 0).map(course => (
                  <li key={course.id}><strong>{course.title}</strong><p>{course.selectedItems.join(", ")}</p></li>
                ))}</ul>
              </details>
            )}
            <div className={styles.eventDetails}>
              <label>Guests <input type="number" min="1" max="100000" step="1" inputMode="numeric" placeholder="Optional"
                value={guests} onChange={event => setGuests(event.target.validity.valid ? event.target.value : "")}/></label>
              <label>Event date <input type="date" value={eventDate} onChange={event => setEventDate(event.target.value)}/></label>
            </div>
            <a className={styles.quoteAction} href={waLink(message)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17}/> Request a quote
            </a>
            <p className={styles.quoteNote}>Saaba will confirm availability and pricing for your selection.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
