import { CVAnalysis } from '../models/CVAnalysis.js';
import Job from '../models/Job.js';
import { UserSettings } from '../models/UserSettings.js';
import { User } from '../models/User.js';
import { LearningPath } from '../models/LearningPath.js';
import { SkillTest } from '../models/SkillTest.js';
import { Certificate } from '../models/Certificate.js';
import { JobReadiness } from '../models/JobReadiness.js';

/**
 * Computes and ranks matching active jobs for a given user based on
 * CV skills, verified test skills, certificate skills, target role, and readiness score.
 */
export const computeJobMatchesForUser = async (userId) => {
  const settings = await UserSettings.findOne({ userId });
  const showRemoteFirst = settings?.showRemoteJobsFirst || false;

  let userSkills = [];
  let targetRole = '';

  const analysis = await CVAnalysis.findOne({ userId, isActive: true }).sort({ createdAt: -1 });
  if (analysis) {
    const rawSkills = [
      ...(analysis.skills || []),
      ...(analysis.technicalSkills || []),
      ...(analysis.verifiedSkills || [])
    ];
    userSkills = rawSkills
      .map(s => (typeof s === 'string' ? s : s.name || '').toLowerCase().trim())
      .filter(Boolean);
    if (analysis.targetRole) {
      targetRole = analysis.targetRole.toLowerCase().trim();
    }
  }

  const cert = await Certificate.findOne({ userId }).sort({ createdAt: -1 });
  if (cert) {
    if (!targetRole && cert.targetRole) {
      targetRole = cert.targetRole.toLowerCase().trim();
    }
    if (cert.skillsCompleted && cert.skillsCompleted.length > 0) {
      const certSkills = cert.skillsCompleted.map(s =>
        (typeof s === 'string' ? s : s.name || '').toLowerCase().trim()
      );
      userSkills = [...new Set([...userSkills, ...certSkills])];
    }
  }

  const passedTests = await SkillTest.find({ userId, isCompleted: true });
  const verifiedTestSkills = passedTests
    .map(t => (t.skillName || '').toLowerCase().trim())
    .filter(Boolean);
  userSkills = [...new Set([...userSkills, ...verifiedTestSkills])];

  if (!targetRole) {
    const user = await User.findOne({ uid: userId });
    if (user && user.targetRole) {
      targetRole = user.targetRole.toLowerCase().trim();
    }
  }

  if (!targetRole && analysis?.primaryRole?.role) {
    targetRole = analysis.primaryRole.role.toLowerCase().trim();
  }

  if (!targetRole && analysis?.careerRecommendations && analysis.careerRecommendations.length > 0) {
    targetRole = analysis.careerRecommendations[0].toLowerCase().trim();
  }

  const jobReadiness = await JobReadiness.findOne({ userId });
  if (!targetRole && jobReadiness?.targetRole) {
    targetRole = jobReadiness.targetRole.toLowerCase().trim();
  }

  const readinessScore = Math.max(
    jobReadiness?.score || 0,
    cert?.jobReadinessScore || 0,
    analysis?.careerReadinessScore || 0,
    analysis?.cvScore || 0,
    analysis?.skillMatchScore || 0
  );

  const isPersonalized = settings?.personalizedRecommendations !== false;
  let userProgress = 0;

  if (isPersonalized) {
    const activePath = await LearningPath.findOne({ userId, status: 'active' });
    if (activePath) {
      userProgress = activePath.progress || 0;
    }
  }

  const jobs = await Job.find({ status: { $in: ['active', 'Active'] } });

  const matchedJobs = jobs.map(job => {
    let matchPercentage = 60;

    const jobTitle = (job.title || '').toLowerCase();
    const jobSkills = (job.skills || []).map(s => s.toLowerCase().trim());

    if (userSkills.length > 0 && jobSkills.length > 0) {
      let matchedCount = 0;
      jobSkills.forEach(js => {
        const matches = userSkills.some(
          us => us === js || us.includes(js) || js.includes(us)
        );
        if (matches) matchedCount++;
      });

      matchPercentage = Math.round((matchedCount / jobSkills.length) * 100);
    } else if (targetRole) {
      if (jobTitle.includes(targetRole) || targetRole.includes(jobTitle)) {
        matchPercentage = 85;
      }
    }

    if (targetRole) {
      const targetWords = targetRole.split(/\s+/).filter(w => w.length > 2);
      const matchesTargetWord = targetWords.some(tw => jobTitle.includes(tw));
      if (matchesTargetWord) {
        matchPercentage = Math.max(matchPercentage, 75) + 12;
      }
    }

    if (readinessScore >= 90) {
      matchPercentage += 10;
    } else if (userProgress > 0) {
      matchPercentage += Math.round(userProgress * 0.1);
    }

    matchPercentage = Math.min(Math.max(matchPercentage, 55), 98);

    const isRemote =
      (job.location && job.location.toLowerCase().includes('remote')) ||
      (job.jobType && job.jobType.toLowerCase().includes('remote'));

    return {
      ...job.toObject(),
      match: matchPercentage,
      isRemote
    };
  });

  matchedJobs.sort((a, b) => {
    if (showRemoteFirst) {
      if (a.isRemote && !b.isRemote) return -1;
      if (!a.isRemote && b.isRemote) return 1;
    }
    return b.match - a.match;
  });

  return matchedJobs.slice(0, 15);
};
