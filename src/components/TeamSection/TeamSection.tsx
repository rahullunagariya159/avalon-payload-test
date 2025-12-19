import type { Staff } from "@/payload-types";
import { getMediaUrl } from "@/utilities/getMediaUrl";
import Image from "next/image";
import styles from "./TeamSection.module.css";

interface TeamSectionProps {
  staffMembers: Staff[];
}

interface GroupedStaff {
  [key: string]: Staff[];
}

const TEAM_LABELS: Record<string, string> = {
  executive: "Executive",
  clinical: "Clinical",
  medical: "Medical",
  admissions: "Admissions",
  nursing: "Nursing",
  "client-services": "Client Services",
  operations: "Operations",
  specialists: "Specialists",
  "culinary-chef": "Culinary/Chef",
  administration: "Administration",
  housekeeping: "Housekeeping",
};

const TEAM_ORDER = [
  "executive",
  "clinical",
  "medical",
  "admissions",
  "nursing",
  "client-services",
  "operations",
  "specialists",
  "culinary-chef",
  "administration",
  "housekeeping",
] as const;

export default function TeamSection({ staffMembers }: TeamSectionProps) {
  const groupedStaff = staffMembers.reduce<GroupedStaff>((acc, member) => {
    const { team } = member;
    if (!acc[team]) {
      acc[team] = [];
    }
    acc[team].push(member);
    return acc;
  }, {});

  return (
    <div className={styles.container}>
      {TEAM_ORDER.map((teamKey) => {
        const members = groupedStaff[teamKey];
        if (!members?.length) return null;

        return (
          <section key={teamKey} className={styles.teamSection}>
            <h2 className={styles.teamTitle}>{TEAM_LABELS[teamKey]}</h2>
            <div className={styles.grid}>
              {members.map((member) => {
                const photo = typeof member.photo === "object" ? member.photo : null;
                const photoUrl = photo?.url ? getMediaUrl(photo.url, photo.updatedAt) : null;

                const memberContent = (
                  <>
                    {photoUrl && photo ? (
                      <div className={styles.photoWrapper}>
                        <Image
                          src={photoUrl}
                          alt={photo.alt || member.name}
                          width={photo.width ?? 200}
                          height={photo.height ?? 200}
                          className={styles.photo}
                          sizes="(max-width: 768px) 150px, 200px"
                        />
                      </div>
                    ) : (
                      <div className={styles.photoPlaceholder} />
                    )}
                    <h3 className={styles.name}>{member.name}</h3>
                    <p className={styles.position}>{member.position}</p>
                    {member.description && (
                      <p className={styles.description}>{member.description}</p>
                    )}
                  </>
                );

                return member.hasOwnPage ? (
                  <a
                    key={member.id}
                    href="#"
                    className={styles.memberItem}
                    aria-label={`View ${member.name}'s profile`}
                  >
                    {memberContent}
                  </a>
                ) : (
                  <div key={member.id} className={styles.memberItem}>
                    {memberContent}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
