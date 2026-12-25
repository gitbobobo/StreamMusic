import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import styles from "./styles.module.css";

export default function AnnouncementBarContent({ className }) {
  return (
    <div className={className}>
      <div className={styles.content}>
        <Translate id="announcement.musiver2.launch">
          音流 2.0 已上架，更多平台支持，更多易用功能，欢迎体验。
        </Translate>{" "}
        <Link href="https://app.musiver.cn/" className={styles.link}>
          <Translate id="announcement.musiver2.website">访问新版官网</Translate>
        </Link>
      </div>
    </div>
  );
}
