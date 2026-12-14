
class CampusService {

  static getStudentProfile(rollNumber) {
    const students = {
      "101": {
        name: "Rohit",
        department: "CSE",
        semester: 5
      },
      "102": {
        name: "Aman",
        department: "CSE",
        semester: 5
      }
    };

    return JSON.stringify(
      students[rollNumber] || {
        error: "Student not found"
      }
    );
  }

  static checkAttendance(attended, total) {
    if (
      total <= 0 ||
      attended < 0 ||
      attended > total
    ) {
      return JSON.stringify({
        error: "Invalid attendance values"
      });
    }

    const percentage = (attended / total) * 100;

    return JSON.stringify({
      attended,
      total,
      percentage: Number(percentage.toFixed(2)),
      status: percentage >= 75 ? "Eligible" : "Below 75%"
    });
  }

  static calculateRequiredAttendance(attended, total, target = 75) {
    if (
      total <= 0 ||
      attended < 0 ||
      attended > total ||
      target <= 0 ||
      target >= 100
    ) {
      return JSON.stringify({
        error: "Invalid input"
      });
    }

    const current = (attended / total) * 100;

    if (current >= target) {
      return JSON.stringify({
        message: "You have already reached your target."
      });
    }

    const required = Math.ceil(
      (target * total - 100 * attended) / (100 - target)
    );

    return JSON.stringify({
      currentAttendance: Number(current.toFixed(2)),
      targetAttendance: target,
      additionalClasses: required
    });
  }

  static getNotices() {
    return JSON.stringify([
      {
        id: 1,
        title: "Internal Assessment",
        message: "Check the department notice board for examination updates."
      },
      {
        id: 2,
        title: "Project Submission",
        message: "Submit your project documentation before the announced deadline."
      }
    ]);
  }

  static createSupportTicket(studentName, issue) {
    if (!studentName || !issue) {
      return JSON.stringify({
        error: "Student name and issue are required."
      });
    }

    return JSON.stringify({
      ticketId: "CA-" + Date.now(),
      studentName,
      issue,
      status: "Open",
      message: "Support ticket created successfully."
    });
  }
}

module.exports = { CampusService };
