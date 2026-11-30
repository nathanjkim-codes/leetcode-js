function moveZeroes(nums) {
  let left = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[left] = nums[i];
      left++;
    }
  }

  for (let i = left; i < nums.length; i++) {
    nums[i] = 0;
  }
}
