import React from 'react'
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#ffffff',
    padding: 40,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #2c3e50',
    paddingBottom: 15,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  contactInfo: {
    fontSize: 10,
    color: '#555',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  contactItem: {
    marginRight: 15,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
    textTransform: 'uppercase',
    borderBottom: '1 solid #bdc3c7',
    paddingBottom: 5,
    letterSpacing: 1,
  },
  profileText: {
    fontSize: 10,
    color: '#333',
    lineHeight: 1.6,
    textAlign: 'justify',
  },
  educationItem: {
    marginBottom: 12,
    paddingLeft: 10,
  },
  educationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  degree: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  institution: {
    fontSize: 10,
    color: '#555',
    marginBottom: 2,
  },
  year: {
    fontSize: 10,
    color: '#7f8c8d',
  },
  experienceItem: {
    marginBottom: 15,
    paddingLeft: 10,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  jobTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  company: {
    fontSize: 10,
    color: '#555',
    marginBottom: 4,
  },
  duration: {
    fontSize: 10,
    color: '#7f8c8d',
  },
  bulletPoint: {
    fontSize: 9,
    color: '#333',
    marginLeft: 15,
    marginBottom: 3,
    lineHeight: 1.5,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingLeft: 10,
  },
  skillBadge: {
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
    fontSize: 9,
    color: '#2c3e50',
  },
  certificateItem: {
    marginBottom: 8,
    paddingLeft: 10,
  },
  certificateName: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2,
  },
  certificateDetails: {
    fontSize: 9,
    color: '#555',
  },
  portfolioTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 25,
    marginBottom: 15,
    textAlign: 'center',
    borderTop: '2 solid #2c3e50',
    borderBottom: '2 solid #2c3e50',
    paddingVertical: 10,
  },
  projectItem: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
    borderLeft: '3 solid #3498db',
  },
  projectTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 6,
  },
  projectRole: {
    fontSize: 9,
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginBottom: 6,
  },
  projectDescription: {
    fontSize: 9,
    color: '#333',
    lineHeight: 1.5,
    marginBottom: 6,
  },
  projectTools: {
    fontSize: 8,
    color: '#555',
    fontWeight: 'bold',
  },
  projectLink: {
    fontSize: 8,
    color: '#3498db',
    marginTop: 4,
  },
  divider: {
    width: '30%',
    height: 1,
    backgroundColor: '#bdc3c7',
    alignSelf: 'center',
    marginVertical: 15,
  },
})

const CVDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.name}>John Anderson</Text>
        <View style={styles.contactInfo}>
          <Text style={styles.contactItem}>+1 (555) 123-4567</Text>
          <Text style={styles.contactItem}>john.anderson@email.com</Text>
          <Text style={styles.contactItem}>San Francisco, CA</Text>
          <Text style={styles.contactItem}>linkedin.com/in/johnanderson</Text>
        </View>
      </View>

      {/* Profile Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Summary</Text>
        <Text style={styles.profileText}>
          Results-driven software engineer with 5+ years of experience in full-stack development and a passion for creating elegant, user-centric solutions. Proven track record of delivering high-quality applications using modern technologies. Strong collaborator with excellent problem-solving skills and a commitment to continuous learning and innovation in the tech industry.
        </Text>
      </View>

      {/* Education */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education</Text>

        <View style={styles.educationItem}>
          <View style={styles.educationHeader}>
            <Text style={styles.degree}>Bachelor of Science in Computer Science</Text>
            <Text style={styles.year}>2015 - 2019</Text>
          </View>
          <Text style={styles.institution}>Stanford University, Stanford, CA</Text>
        </View>

        <View style={styles.educationItem}>
          <View style={styles.educationHeader}>
            <Text style={styles.degree}>High School Diploma</Text>
            <Text style={styles.year}>2011 - 2015</Text>
          </View>
          <Text style={styles.institution}>Lincoln High School, San Francisco, CA</Text>
        </View>
      </View>

      {/* Work Experience */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Work Experience</Text>

        <View style={styles.experienceItem}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Senior Software Engineer</Text>
            <Text style={styles.duration}>2021 - Present</Text>
          </View>
          <Text style={styles.company}>TechCorp Solutions, San Francisco, CA</Text>
          <Text style={styles.bulletPoint}>• Led development of microservices architecture serving 2M+ daily active users</Text>
          <Text style={styles.bulletPoint}>• Reduced application load time by 40% through code optimization and caching strategies</Text>
          <Text style={styles.bulletPoint}>• Mentored team of 5 junior developers and conducted code reviews</Text>
          <Text style={styles.bulletPoint}>• Implemented CI/CD pipelines resulting in 60% faster deployment cycles</Text>
        </View>

        <View style={styles.experienceItem}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Software Engineer</Text>
            <Text style={styles.duration}>2019 - 2021</Text>
          </View>
          <Text style={styles.company}>StartupHub Inc., Palo Alto, CA</Text>
          <Text style={styles.bulletPoint}>• Developed RESTful APIs and integrated third-party services</Text>
          <Text style={styles.bulletPoint}>• Built responsive web applications using React and TypeScript</Text>
          <Text style={styles.bulletPoint}>• Collaborated with cross-functional teams to deliver features on schedule</Text>
          <Text style={styles.bulletPoint}>• Participated in agile ceremonies and sprint planning</Text>
        </View>

        <View style={styles.experienceItem}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Software Engineering Intern</Text>
            <Text style={styles.duration}>Summer 2018</Text>
          </View>
          <Text style={styles.company}>Google, Mountain View, CA</Text>
          <Text style={styles.bulletPoint}>• Contributed to internal tools development using Python and Go</Text>
          <Text style={styles.bulletPoint}>• Automated testing procedures, improving code coverage by 25%</Text>
          <Text style={styles.bulletPoint}>• Presented project results to team of 20+ engineers</Text>
        </View>
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          <Text style={styles.skillBadge}>JavaScript/TypeScript</Text>
          <Text style={styles.skillBadge}>React/Next.js</Text>
          <Text style={styles.skillBadge}>Node.js</Text>
          <Text style={styles.skillBadge}>Python</Text>
          <Text style={styles.skillBadge}>PostgreSQL</Text>
          <Text style={styles.skillBadge}>MongoDB</Text>
          <Text style={styles.skillBadge}>Docker</Text>
          <Text style={styles.skillBadge}>Kubernetes</Text>
          <Text style={styles.skillBadge}>AWS</Text>
          <Text style={styles.skillBadge}>Git</Text>
          <Text style={styles.skillBadge}>Agile/Scrum</Text>
          <Text style={styles.skillBadge}>Team Leadership</Text>
        </View>
      </View>

      {/* Certificates */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Certificates & Training</Text>

        <View style={styles.certificateItem}>
          <Text style={styles.certificateName}>AWS Certified Solutions Architect - Associate</Text>
          <Text style={styles.certificateDetails}>Amazon Web Services | 2022</Text>
        </View>

        <View style={styles.certificateItem}>
          <Text style={styles.certificateName}>Professional Scrum Master I (PSM I)</Text>
          <Text style={styles.certificateDetails}>Scrum.org | 2021</Text>
        </View>

        <View style={styles.certificateItem}>
          <Text style={styles.certificateName}>Advanced React Patterns</Text>
          <Text style={styles.certificateDetails}>Frontend Masters | 2020</Text>
        </View>
      </View>

      {/* Portfolio Section */}
      <Text style={styles.portfolioTitle}>PORTFOLIO</Text>

      <View style={styles.projectItem}>
        <Text style={styles.projectTitle}>E-Commerce Platform Redesign</Text>
        <Text style={styles.projectRole}>Lead Developer & Architect</Text>
        <Text style={styles.projectDescription}>
          Redesigned and rebuilt a legacy e-commerce platform handling $5M+ in monthly transactions. Implemented modern microservices architecture with improved scalability and performance. Reduced checkout time by 35% and increased conversion rates by 22%.
        </Text>
        <Text style={styles.projectTools}>Tools: React, Node.js, PostgreSQL, Redis, Docker, AWS</Text>
        <Text style={styles.projectLink}>Outcome: Successfully launched with zero downtime, 99.9% uptime</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.projectItem}>
        <Text style={styles.projectTitle}>Real-Time Analytics Dashboard</Text>
        <Text style={styles.projectRole}>Full-Stack Developer</Text>
        <Text style={styles.projectDescription}>
          Built a real-time analytics dashboard for monitoring application performance and user behavior. Implemented WebSocket connections for live data updates and created interactive data visualizations. Used by 500+ internal users for business intelligence.
        </Text>
        <Text style={styles.projectTools}>Tools: React, D3.js, Socket.io, Express, MongoDB</Text>
        <Text style={styles.projectLink}>Outcome: Reduced reporting time from hours to real-time</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.projectItem}>
        <Text style={styles.projectTitle}>Mobile Fitness Application</Text>
        <Text style={styles.projectRole}>Backend Developer</Text>
        <Text style={styles.projectDescription}>
          Developed RESTful API and database architecture for a mobile fitness tracking application. Implemented user authentication, workout tracking, and social features. Optimized database queries for handling 100K+ daily active users.
        </Text>
        <Text style={styles.projectTools}>Tools: Node.js, Express, PostgreSQL, JWT, AWS S3</Text>
        <Text style={styles.projectLink}>Link: Available on iOS and Android app stores</Text>
      </View>
    </Page>
  </Document>
)

export default CVDocument
