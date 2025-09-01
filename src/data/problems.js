// Coding Problems Database
const problems = {
  dataStructures: {
    title: "Data Structures",
    icon: "💾",
    description: "Fundamental building blocks for organizing data efficiently.",
    problems: [
      {
        id: "ds-1",
        title: "Two Sum",
        difficulty: "Easy",
        category: "Arrays",
        description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

Example 1:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

Example 2:
Input: nums = [3,2,4], target = 6
Output: [1,2]

Example 3:
Input: nums = [3,3], target = 6
Output: [0,1]

Constraints:
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9
- Only one valid answer exists.`,
        starterCode: `import java.util.*;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        
    }
    
    public static void main(String[] args) {
        Solution solution = new Solution();
        
        // Test case 1
        int[] nums1 = {2, 7, 11, 15};
        int target1 = 9;
        int[] result1 = solution.twoSum(nums1, target1);
        System.out.println("Result: [" + result1[0] + ", " + result1[1] + "]");
        
        // Test case 2
        int[] nums2 = {3, 2, 4};
        int target2 = 6;
        int[] result2 = solution.twoSum(nums2, target2);
        System.out.println("Result: [" + result2[0] + ", " + result2[1] + "]");
    }
}`,
        hints: [
          "Use a HashMap to store numbers and their indices",
          "For each number, check if (target - current number) exists in the HashMap",
          "Time complexity should be O(n)"
        ],
        patterns: ["Hash Table", "Array Traversal"]
      },
      {
        id: "ds-2",
        title: "Valid Parentheses",
        difficulty: "Easy",
        category: "Stack",
        description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
- Open brackets must be closed by the same type of brackets.
- Open brackets must be closed in the correct order.
- Every close bracket has a corresponding open bracket of the same type.

Example 1:
Input: s = "()"
Output: true

Example 2:
Input: s = "()[]{}"
Output: true

Example 3:
Input: s = "(]"
Output: false

Constraints:
- 1 <= s.length <= 10^4
- s consists of parentheses only '()[]{}'.`,
        starterCode: `import java.util.*;

public class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        
    }
    
    public static void main(String[] args) {
        Solution solution = new Solution();
        
        // Test cases
        System.out.println(solution.isValid("()"));      // Expected: true
        System.out.println(solution.isValid("()[]{}")); // Expected: true
        System.out.println(solution.isValid("(]"));     // Expected: false
        System.out.println(solution.isValid("([)]"));   // Expected: false
        System.out.println(solution.isValid("{[]}"));   // Expected: true
    }
}`,
        hints: [
          "Use a Stack data structure",
          "Push opening brackets onto the stack",
          "When you encounter a closing bracket, check if it matches the top of the stack"
        ],
        patterns: ["Stack", "String Processing"]
      },
      {
        id: "ds-3",
        title: "Reverse Linked List",
        difficulty: "Easy",
        category: "Linked List",
        description: `Given the head of a singly linked list, reverse the list, and return the reversed list.

Example 1:
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]

Example 2:
Input: head = [1,2]
Output: [2,1]

Example 3:
Input: head = []
Output: []

Constraints:
- The number of nodes in the list is the range [0, 5000].
- -5000 <= Node.val <= 5000

Follow up: A linked list can be reversed either iteratively or recursively. Could you implement both?`,
        starterCode: `// Definition for singly-linked list.
class ListNode {
    int val;
    ListNode next;
    ListNode() {}
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}

public class Solution {
    public ListNode reverseList(ListNode head) {
        // Write your solution here
        
    }
    
    // Helper method to print the list
    public void printList(ListNode head) {
        ListNode current = head;
        while (current != null) {
            System.out.print(current.val + " ");
            current = current.next;
        }
        System.out.println();
    }
    
    public static void main(String[] args) {
        Solution solution = new Solution();
        
        // Create test list: 1 -> 2 -> 3 -> 4 -> 5
        ListNode head = new ListNode(1);
        head.next = new ListNode(2);
        head.next.next = new ListNode(3);
        head.next.next.next = new ListNode(4);
        head.next.next.next.next = new ListNode(5);
        
        System.out.print("Original: ");
        solution.printList(head);
        
        ListNode reversed = solution.reverseList(head);
        System.out.print("Reversed: ");
        solution.printList(reversed);
    }
}`,
        hints: [
          "Keep track of previous, current, and next nodes",
          "Reverse the link between current and previous",
          "Move all pointers one step forward"
        ],
        patterns: ["Linked List", "Two Pointers"]
      }
    ]
  },
  
  algorithms: {
    title: "Algorithms",
    icon: "⚡",
    description: "Learn systematic approaches to solve complex computational problems.",
    problems: [
      {
        id: "algo-1",
        title: "Binary Search",
        difficulty: "Easy",
        category: "Search",
        description: `Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.

You must write an algorithm with O(log n) runtime complexity.

Example 1:
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
Explanation: 9 exists in nums and its index is 4

Example 2:
Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
Explanation: 2 does not exist in nums so return -1

Constraints:
- 1 <= nums.length <= 10^4
- -10^4 < nums[i], target < 10^4
- All the integers in nums are unique.
- nums is sorted in ascending order.`,
        starterCode: `public class Solution {
    public int search(int[] nums, int target) {
        // Write your solution here
        
    }
    
    public static void main(String[] args) {
        Solution solution = new Solution();
        
        int[] nums1 = {-1, 0, 3, 5, 9, 12};
        System.out.println(solution.search(nums1, 9));  // Expected: 4
        System.out.println(solution.search(nums1, 2));  // Expected: -1
        
        int[] nums2 = {5};
        System.out.println(solution.search(nums2, 5));  // Expected: 0
    }
}`,
        hints: [
          "Use two pointers: left and right",
          "Calculate mid = left + (right - left) / 2",
          "Compare nums[mid] with target and adjust search space"
        ],
        patterns: ["Binary Search", "Divide and Conquer"]
      },
      {
        id: "algo-2",
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        category: "Sorting",
        description: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.

Example 1:
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]

Example 2:
Input: list1 = [], list2 = []
Output: []

Example 3:
Input: list1 = [], list2 = [0]
Output: [0]

Constraints:
- The number of nodes in both lists is in the range [0, 50].
- -100 <= Node.val <= 100
- Both list1 and list2 are sorted in non-decreasing order.`,
        starterCode: `// Definition for singly-linked list.
class ListNode {
    int val;
    ListNode next;
    ListNode() {}
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}

public class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Write your solution here
        
    }
    
    // Helper method to print the list
    public void printList(ListNode head) {
        ListNode current = head;
        while (current != null) {
            System.out.print(current.val + " ");
            current = current.next;
        }
        System.out.println();
    }
    
    public static void main(String[] args) {
        Solution solution = new Solution();
        
        // Create first list: 1 -> 2 -> 4
        ListNode list1 = new ListNode(1);
        list1.next = new ListNode(2);
        list1.next.next = new ListNode(4);
        
        // Create second list: 1 -> 3 -> 4
        ListNode list2 = new ListNode(1);
        list2.next = new ListNode(3);
        list2.next.next = new ListNode(4);
        
        System.out.print("List 1: ");
        solution.printList(list1);
        System.out.print("List 2: ");
        solution.printList(list2);
        
        ListNode merged = solution.mergeTwoLists(list1, list2);
        System.out.print("Merged: ");
        solution.printList(merged);
    }
}`,
        hints: [
          "Use a dummy node to simplify the logic",
          "Compare the values and link the smaller one",
          "Don't forget to handle remaining nodes"
        ],
        patterns: ["Two Pointers", "Linked List", "Merge"]
      }
    ]
  },
  
  studyTopics: {
    title: "Study Topics",
    icon: "🎯",
    description: "Explore additional concepts like OOP, databases, and operating systems.",
    problems: [
      {
        id: "study-1",
        title: "Object-Oriented Design: Parking Lot",
        difficulty: "Medium",
        category: "System Design",
        description: `Design a parking lot system that can handle different types of vehicles.

Requirements:
- The parking lot has multiple levels
- Each level has multiple spots
- Different spot sizes: Compact, Large, Motorcycle
- Different vehicle types: Car, Truck, Motorcycle
- Track which spots are occupied
- Find available spots for a vehicle

Design classes and their relationships for this system.

Think about:
- What classes do you need?
- What are the relationships between them?
- What methods should each class have?
- How do you handle different vehicle types and spot sizes?`,
        starterCode: `// Vehicle classes
abstract class Vehicle {
    protected String licensePlate;
    protected VehicleType type;
    protected int spotsNeeded;
    
    public Vehicle(String licensePlate, VehicleType type) {
        this.licensePlate = licensePlate;
        this.type = type;
    }
    
    // Abstract method - each vehicle type will implement this differently
    public abstract boolean canFitInSpot(ParkingSpot spot);
    public abstract void park(ParkingSpot spot);
    
    // Getters and setters
    public String getLicensePlate() { return licensePlate; }
    public VehicleType getType() { return type; }
    public int getSpotsNeeded() { return spotsNeeded; }
}

enum VehicleType {
    CAR, TRUCK, MOTORCYCLE
}

enum SpotSize {
    COMPACT, LARGE, MOTORCYCLE
}

// TODO: Implement the following classes:
// 1. Car extends Vehicle
// 2. Truck extends Vehicle  
// 3. Motorcycle extends Vehicle
// 4. ParkingSpot class
// 5. Level class
// 6. ParkingLot class

public class ParkingLotSystem {
    public static void main(String[] args) {
        // Test your implementation here
        ParkingLot lot = new ParkingLot(3); // 3 levels
        
        Vehicle car = new Car("ABC123");
        Vehicle truck = new Truck("XYZ789");
        Vehicle motorcycle = new Motorcycle("BIKE01");
        
        System.out.println("Parking car: " + lot.parkVehicle(car));
        System.out.println("Parking truck: " + lot.parkVehicle(truck));
        System.out.println("Parking motorcycle: " + lot.parkVehicle(motorcycle));
    }
}`,
        hints: [
          "Start with the Vehicle hierarchy - what properties and methods do all vehicles share?",
          "Think about composition - ParkingLot has Levels, Levels have ParkingSpots",
          "Consider how to match vehicle types with appropriate spot sizes",
          "Use enums for fixed sets of values like VehicleType and SpotSize"
        ],
        patterns: ["Object-Oriented Design", "Inheritance", "Composition", "Strategy Pattern"]
      },
      {
        id: "study-2",
        title: "Concurrency: Producer-Consumer",
        difficulty: "Hard",
        category: "Multithreading",
        description: `Implement the classic Producer-Consumer problem using Java's concurrency utilities.

Requirements:
- A bounded buffer that can hold a maximum number of items
- Producer threads that add items to the buffer
- Consumer threads that remove items from the buffer
- Thread-safe operations (no race conditions)
- Proper synchronization to avoid deadlocks
- Handle the case when buffer is full (producers wait)
- Handle the case when buffer is empty (consumers wait)

Use Java's BlockingQueue or implement your own synchronization with wait/notify.`,
        starterCode: `import java.util.*;
import java.util.concurrent.*;

class Item {
    private int id;
    private String data;
    
    public Item(int id, String data) {
        this.id = id;
        this.data = data;
    }
    
    @Override
    public String toString() {
        return "Item{id=" + id + ", data='" + data + "'}";
    }
}

class Producer implements Runnable {
    private BlockingQueue<Item> buffer;
    private String name;
    
    public Producer(BlockingQueue<Item> buffer, String name) {
        this.buffer = buffer;
        this.name = name;
    }
    
    @Override
    public void run() {
        // TODO: Implement producer logic
        // Produce items and add them to the buffer
        // Handle InterruptedException
    }
}

class Consumer implements Runnable {
    private BlockingQueue<Item> buffer;
    private String name;
    
    public Consumer(BlockingQueue<Item> buffer, String name) {
        this.buffer = buffer;
        this.name = name;
    }
    
    @Override
    public void run() {
        // TODO: Implement consumer logic
        // Consume items from the buffer
        // Handle InterruptedException
    }
}

public class ProducerConsumerExample {
    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<Item> buffer = new ArrayBlockingQueue<>(5); // Buffer size: 5
        
        // Create producers and consumers
        Thread producer1 = new Thread(new Producer(buffer, "Producer-1"));
        Thread producer2 = new Thread(new Producer(buffer, "Producer-2"));
        Thread consumer1 = new Thread(new Consumer(buffer, "Consumer-1"));
        Thread consumer2 = new Thread(new Consumer(buffer, "Consumer-2"));
        
        // Start threads
        producer1.start();
        producer2.start();
        consumer1.start();
        consumer2.start();
        
        // Let them run for a while
        Thread.sleep(10000);
        
        // Interrupt all threads
        producer1.interrupt();
        producer2.interrupt();
        consumer1.interrupt();
        consumer2.interrupt();
        
        System.out.println("Program finished.");
    }
}`,
        hints: [
          "Use BlockingQueue.put() for producers (blocks when buffer is full)",
          "Use BlockingQueue.take() for consumers (blocks when buffer is empty)",
          "Handle InterruptedException properly to allow graceful shutdown",
          "Add logging to see the producer-consumer interactions"
        ],
        patterns: ["Producer-Consumer", "BlockingQueue", "Multithreading", "Synchronization"]
      }
    ]
  }
};

module.exports = problems;