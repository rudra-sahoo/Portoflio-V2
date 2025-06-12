import styles from "./stats.module.scss";
import { AiFillCode, AiFillProject } from "react-icons/ai";
import { MdDevicesOther } from "react-icons/md"
import { Reveal } from "@/components/utils/Reveal";

export const Stats = () => {
  return (
    <div className={styles.stats}>
      <Reveal>
        <div className={styles.statColumn}>
          <h4>
            <AiFillCode size="2.4rem" color="var(--brand)" />
            <span>Quick Stats</span>
          </h4>
          <div className={styles.statGrid}>
            <span className="chip">3+ Years Coding</span>
            <span className="chip">Full Stack Developer</span>
            <span className="chip">MERN Stack Expert</span>
            <span className="chip">Cloud Enthusiast</span>
            <span className="chip">AI/ML Learner</span>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={styles.statColumn}>
          <h4>
            <AiFillProject size="2.4rem" color="var(--brand)" />
            <span>Focus Areas</span>
          </h4>
          <div className={styles.statGrid}>
            <span className="chip">Web Development</span>
            <span className="chip">Mobile Apps</span>
            <span className="chip">Cloud Solutions</span>
            <span className="chip">API Development</span>
            <span className="chip">Prompt Engineering</span>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
